# Day 8 : Noir Detective Voice Agent - AI-Powered Mystery

An immersive voice-powered Detective Mystery game featuring real-time AI responses, natural conversation flow, and a moody Noir UI. Built with LiveKit Agents and Murf.ai's ultra-fast voice synthesis.

![Noir Detective](https://img.shields.io/badge/Theme-Noir%20Detective-black) ![Voice AI](https://img.shields.io/badge/Voice%20AI-LiveKit%20%2B%20Murf-blue) ![Real-time](https://img.shields.io/badge/Real--time-WebRTC-green)

## ✨ Features

### 🎭 Immersive Gameplay
*   **Real-time Voice Interaction** - Natural conversation with an AI Narrator.
*   **Dynamic Storytelling** - Your choices shape the investigation.
*   **Investigation Mechanics** - Inspect objects and uncover hidden clues.
*   **Case Notebook** - Track clues, suspects, and locations in real-time.
*   **Atmospheric Narrative** - Cinematic descriptions of a rainy, gritty 1940s city.

### 🎨 Noir UI
*   **Dark Theme** with Sepia/Monochrome accents.
*   **Real-time Case Notebook** with live clue updates.
*   **Audio Visualizer** for agent voice feedback.
*   **Responsive Design** for all screen sizes.

### 🤖 AI-Powered Features
*   **Natural Language Processing** - Understands complex player questions.
*   **Context-Aware Responses** - Remembers clues found and suspects met.
*   **Dynamic Case System** - Tracks the state of "The Case of the Vanishing Starlet".
*   **Inventory Management** - Log evidence and items.

---

## 🚀 Quick Start

### Prerequisites
*   Node.js 18+ and pnpm
*   Python 3.11+
*   LiveKit account (free tier available)
*   Murf.ai API key

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/NishthaSingh24/Day-8---AI-Voice-Agent-Challenge.git
    cd Day-8---AI-Voice-Agent-Challenge
    ```

2.  **Set up the backend**
    ```bash
    cd backend
    uv venv
    # Activate venv (Windows: .venv\Scripts\activate, Mac/Linux: source .venv/bin/activate)
    uv pip install -r requirements.txt
    ```

3.  **Configure environment variables**
    *   Create `backend/.env.local`:
        ```env
        LIVEKIT_URL=wss://your-livekit-url
        LIVEKIT_API_KEY=your-api-key
        LIVEKIT_API_SECRET=your-api-secret
        MURF_API_KEY=your-murf-api-key
        GOOGLE_API_KEY=your-gemini-key
        DEEPGRAM_API_KEY=your-deepgram-key
        ```
    *   Create `frontend/.env.local`:
        ```env
        LIVEKIT_API_KEY=your-api-key
        LIVEKIT_API_SECRET=your-api-secret
        LIVEKIT_URL=wss://your-livekit-url
        ```

4.  **Install frontend dependencies**
    ```bash
    cd ../frontend
    pnpm install
    ```

### Running the Application

1.  **Terminal 1 - Backend Agent:**
    ```bash
    cd backend
    uv run python src/agent.py dev
    ```

2.  **Terminal 2 - Frontend:**
    ```bash
    cd frontend
    pnpm dev
    ```

3.  **Open** `http://localhost:3000` in your browser.

---

## 🎮 How to Play

1.  **Start the Case** - Click "TAKE THE CASE" on the welcome screen.
2.  **Speak Naturally** - "I want to investigate the letter."
3.  **Make Choices** - "I'll go to the apartment."
4.  **Track Progress** - Watch your Case Notebook fill up with clues.

### Example Commands
*   "Investigate the desk."
*   "What do we know about the suspect?"
*   "Check my notebook."
*   "Add the lipstick to my evidence."

---

## 🏗️ Architecture

### Tech Stack
*   **Frontend:** Next.js 15, React, TypeScript, Tailwind CSS, Framer Motion
*   **Backend:** Python, LiveKit Agents, Google Gemini 1.5 Flash
*   **Voice:** Murf.ai (Ryan/Fin)
*   **Real-time:** LiveKit WebRTC

### Project Structure
```
Day-8---AI-Voice-Agent-Challenge/
├── backend/
│   ├── src/
│   │   ├── agent.py          # Main game logic & State
│   │   └── murf_tts.py       # Murf.ai integration
│   └── .env.local
├── frontend/
│   ├── components/
│   │   └── app/
│   │       ├── welcome-view.tsx
│   │       ├── session-view.tsx
│   │       └── cart-display.tsx # Case Notebook UI
│   └── .env.local
```

---

## 🎨 UI Customization
The Noir theme uses:
*   **Background:** Near Black (`oklch(0.15 0 0)`)
*   **Text:** Off-White/Sepia (`oklch(0.9 0 0)`)
*   **Accent:** Old Paper (`oklch(0.8 0.02 80)`)

Modify `frontend/styles/globals.css` to customize colors.

---

## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License
This project is licensed under the MIT License.

## 🙏 Acknowledgments
*   Built for the **Murf.ai Voice Agents Challenge**
*   Powered by **LiveKit**
*   Voice synthesis by **Murf.ai**
*   AI by **Google Gemini**

## 📧 Contact
**Nishtha Singh**

*   **GitHub:** [@NishthaSingh24](https://github.com/NishthaSingh24)
*   **LinkedIn:** [Connect with me](https://www.linkedin.com/in/nishtha-singh-24/)
