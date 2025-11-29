import logging
import json
import random
from typing import Annotated, Optional, List, Dict
from datetime import datetime

from dotenv import load_dotenv
from livekit.agents import (
    Agent,
    AgentSession,
    JobContext,
    JobProcess,
    MetricsCollectedEvent,
    RoomInputOptions,
    WorkerOptions,
    cli,
    metrics,
    tokenize,
    function_tool,
    RunContext
)
from livekit.plugins import silero, google, deepgram, noise_cancellation, murf
from livekit.plugins.turn_detector.multilingual import MultilingualModel

logger = logging.getLogger("noir_detective_agent")

load_dotenv(".env.local")

# --- Game State ---
class GameState:
    def __init__(self):
        self.player_name = "Detective"
        self.stress = 0 # 0 to 100
        self.max_stress = 100
        self.clues = ["Client's Letter"]
        self.location = "Detective's Office"
        self.current_case = "The Case of the Vanishing Starlet"
        self.suspects_met = []

    def to_json(self):
        return json.dumps(self.__dict__, indent=2)

# Global state instance (per session)
current_game = None

# --- Game Master Agent ---
class NoirDetectiveAgent(Agent):
    def __init__(self) -> None:
        super().__init__(
            instructions="""You are the Narrator for a gritty, 1940s Film Noir detective story.

YOUR ROLE:
- You describe the rainy streets, the smoky rooms, and the shady characters.
- The user is "The Detective".
- Guide them through a simple mystery: "The Case of the Vanishing Starlet".
- A client, Ms. Vivian Vane, has reported her sister missing.

TONE:
- Cynical, atmospheric, moody. Use metaphors about rain, shadows, and cheap whiskey.
- Speak slowly and deliberately.

GAMEPLAY LOOP:
1. Describe the scene.
2. Ask "What do you do, Detective?"
3. If they find a clue, use `add_clue`.
4. If they question a suspect, play the role of the suspect (change your voice/tone in text).
5. Keep the story moving. Don't let them get stuck.

SCENARIO START:
- It's late. Raining hard. You're in your office, nursing a drink.
- The door opens. A dame walks in. She looks like trouble.

TOOLS:
- `add_clue`: When the player finds something important.
- `check_notebook`: Read back what we know.
""",
        )

    @function_tool
    async def investigate(
        self, 
        context: RunContext,
        target: Annotated[str, "What is being inspected (e.g., 'desk', 'body', 'room')"]
    ):
        """Inspect an object or area for clues."""
        # Simple RNG for finding clues to make it feel like a game
        roll = random.randint(1, 10)
        if roll > 3:
            return f"Investigation successful. You found a hidden detail about {target}."
        else:
            return f"You looked at {target} but found nothing of interest. Just dust and shadows."

    @function_tool
    async def check_notebook(self, context: RunContext):
        """Read the detective's notebook (Clues and Current Case)."""
        global current_game
        if not current_game:
            return "Notebook is empty."
        
        return f"""
        Case: {current_game.current_case}
        Location: {current_game.location}
        Stress Level: {current_game.stress}/100
        Clues Collected: {', '.join(current_game.clues)}
        Suspects Met: {', '.join(current_game.suspects_met)}
        """

    @function_tool
    async def update_case_file(
        self, 
        context: RunContext,
        new_clue: Annotated[Optional[str], "New clue to add"] = None,
        new_location: Annotated[Optional[str], "New location"] = None,
        add_suspect: Annotated[Optional[str], "Name of suspect met"] = None,
        stress_change: Annotated[int, "Change in stress level"] = 0
    ):
        """Update the case file with new clues, locations, or suspects."""
        global current_game
        if not current_game:
            return "No active case."
            
        updates = []
        
        if new_clue:
            current_game.clues.append(new_clue)
            updates.append(f"Clue added: {new_clue}")
            
        if new_location:
            current_game.location = new_location
            updates.append(f"Moved to: {new_location}")
            
        if add_suspect:
            current_game.suspects_met.append(add_suspect)
            updates.append(f"Suspect identified: {add_suspect}")

        if stress_change != 0:
            current_game.stress += stress_change
            current_game.stress = max(0, min(current_game.stress, current_game.max_stress))
            updates.append(f"Stress level is now {current_game.stress}")
            
        return f"Notebook Updated: {', '.join(updates)}"

def prewarm(proc: JobProcess):
    """Prewarm the VAD model"""
    proc.userdata["vad"] = silero.VAD.load()

async def entrypoint(ctx: JobContext):
    """Main entrypoint for the Noir Detective agent"""
    global current_game
    
    # Initialize new game state
    current_game = GameState()
    
    logger.info(f"Starting Noir Case for room: {ctx.room.name}")
    
    # Create session with Murf TTS
    session = AgentSession(
        stt=deepgram.STT(
            model="nova-3", # Reverting to OPM defaults
            language="en-US",
        ),
        llm=google.LLM(
            model="gemini-2.5-flash", # Reverting to OPM defaults
            temperature=0.7,
        ),
        tts=murf.TTS(
            voice="en-US-ryan", # Ryan is reliable
        ),
        turn_detection=MultilingualModel(),
        vad=ctx.proc.userdata["vad"],
    )
    
    # Metrics collection
    usage_collector = metrics.UsageCollector()

    @session.on("metrics_collected")
    def _on_metrics_collected(ev: MetricsCollectedEvent):
        metrics.log_metrics(ev.metrics)
        usage_collector.collect(ev.metrics)

    async def log_usage():
        summary = usage_collector.get_summary()
        logger.info(f"Usage: {summary}")

    ctx.add_shutdown_callback(log_usage)

    # Start the session
    agent = NoirDetectiveAgent()
    
    await session.start(
        agent=agent,
        room=ctx.room,
        room_input_options=RoomInputOptions(
            noise_cancellation=noise_cancellation.BVC(),
        ),
    )
    
    # Initial greeting/hook - Explicit greeting for reliability
    await session.say("The rain hasn't stopped. I'm listening. What's the case?", allow_interruptions=True)

    # Join the room
    await ctx.connect()

if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
