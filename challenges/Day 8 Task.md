# Day 8 – Noir Detective Mystery

## Overview
Turn your voice agent into a gritty, 1940s Noir Narrator that guides the player through a detective mystery case.

## Scenario
**Universe:** Noir City (1940s Detective Fiction)
**Role:** The Narrator / Game Master
**Tone:** Cynical, atmospheric, moody. Rain, shadows, jazz, and cheap whiskey.

## Goals

### Primary Goal (MVP)
- **Persona:** A narrator with a deep, storytelling voice (Murf AI 'Fin' or 'Ryan').
- **Interactive Mystery:** Narrator describes the crime scene -> Player investigates/interrogates -> Narrator reveals clues.
- **Context:** Remember clues found, suspects met, and the current location.
- **Session:** Solve "The Case of the Vanishing Starlet".

### Advanced Goals (Implemented)
1.  **JSON Case File:** Track Clues, Suspects, Stress Level, and Location.
2.  **Case Notebook UI:** A visual interface (Frontend) that updates in real-time as clues are found.
3.  **Investigation Mechanics:** Tools to inspect objects and uncover hidden details.

## Implementation Plan
1.  **State Management:** Python `GameState` class tracking `clues`, `suspects_met`, and `stress`.
2.  **Tools:**
    *   `investigate(target)`: Inspect an object for clues.
    *   `check_notebook()`: Read back current clues and case status.
    *   `update_case_file(clue, suspect)`: Add new findings to the state.
3.  **System Prompt:**
    *   Define the setting (Rainy night, Detective's office).
    *   Define the rules (Narrator describes, Player acts).
    *   Define the flow (Always end with "What do you do, Detective?").
