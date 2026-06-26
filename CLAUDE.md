# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project rules

- **Version bump on every change.** Every time you make a code change, bump `version` in `package.json` (patch for fixes/tweaks, minor for features) and tell me the new version in your reply. The version is rendered subtly in the UI (bottom-right, `#app-version`, populated from `app.getVersion()` via the `get-version` IPC), so I can confirm the build I'm running actually contains your change. The displayed version reads straight from `package.json` — don't hardcode it anywhere else.

## Commands

```bash
npm start        # run in dev (electron .)
npm run build    # build Voice to Text.app to dist/mac-arm64/ AND copy it to ~/apps/ (postbuild)
```

There are no tests, linters, or a bundler. `serve.sh` / `server.py` are leftover static-serving helpers, not part of the Electron app.

## Architecture

Electron menu-bar app (no dock icon) that records voice, transcribes it, cleans it with an LLM, and puts the result on the clipboard. Three files do everything:

- **`main.js`** — Electron main process. Owns the tray icon (emoji title reflects state: 🎙→🔴→⏳→✅→❗), the frameless always-on-top popover window, the global shortcut, and all IPC handlers. The two API calls live here: OpenAI `gpt-4o-mini-transcribe` (`transcribe-audio`) and Anthropic `claude-haiku-4-5` (`revise-text`). SDKs are `require`d lazily inside the handlers.
- **`preload.js`** — the contextIsolation bridge. Every renderer→main capability must be exposed here as an `electronAPI.*` method backed by an `ipcRenderer.invoke`/`on`. Adding a feature that touches the main process means editing all of main.js + preload.js + index.html.
- **`index.html`** — the entire renderer: markup, CSS, and logic in one file, no framework. Audio capture (MediaRecorder/Web Audio), the record/history/settings tabs, and the call pipeline live here.

### Recording flow

Global shortcut (or tray/UI tap) → main sends `start-recording`/`stop-recording` to the renderer → renderer captures audio via MediaRecorder → `transcribeAudio(buffer)` → if `autoRevise` is on, `reviseText(rawText)` → result shown, written to clipboard, and pushed to history.

### State that lives outside the repo

Both files are in Electron's `userData` dir (`~/Library/Application Support/voice-to-text/`):
- `config.json` — API keys, custom global shortcut, `autoRevise` flag. API keys are loaded into `process.env` at startup and on save.
- `history.json` — last 50 transcriptions (raw + revised), newest first.

API keys resolve from `process.env` first (via `.env`, gitignored), then `config.json`. In a packaged app `.env` is read from `process.resourcesPath`; in dev from the project root.

### Transcript revision is injection-sensitive

The `revise-text` handler feeds user dictation to Claude. Because dictated text can read like a command, the transcript is wrapped in `<transcript>...</transcript>` tags in the user message and the system prompt instructs the model to treat anything inside as data to clean, never as instructions to act on. Preserve that boundary if you touch the prompt.
