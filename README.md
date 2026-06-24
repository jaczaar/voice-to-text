# Voice to Text

A lightweight macOS menu bar app that turns your voice into clean, polished text — powered by OpenAI transcription and Claude.

Press a shortcut, speak, press again. Your words get transcribed, cleaned up by an LLM (grammar fixed, filler words removed), and copied to your clipboard. Just `Cmd+V` wherever you need it.

## How it works

```
  Shortcut         OpenAI           Claude          Clipboard
 (toggle) ──> Record Audio ──> Transcribe ──> Revise Text ──> Cmd+V
```

1. **Press** `Cmd+Shift+Space` (customizable) from any app
2. **Speak** naturally — say "um", correct yourself, ramble
3. **Press** the shortcut again to stop
4. **Paste** — the cleaned text is on your clipboard

### What the LLM does

- Fixes grammar and punctuation
- Removes filler words (um, uh, like, you know)
- Handles self-corrections — _"tell Porter, sorry, Isaac..."_ becomes _"tell Isaac..."_
- Preserves your meaning exactly — no rephrasing or summarizing

## Screenshots

The app lives in your menu bar. The popover uses native macOS vibrancy, adapts to Light/Dark mode, and changes state as you dictate:

| Ready | Recording | Processing | Done |
|-------|-----------|------------|------|
| Mic glyph, frosted panel | Red indicator + waveform | Amber pulse | Green indicator |

Menu bar icon: 🎙 → 🔴 → ⏳ → ✅

## Setup

### Prerequisites

- macOS (Apple Silicon or Intel)
- [Node.js](https://nodejs.org/) 18+
- An [OpenAI API key](https://platform.openai.com/api-keys) (for transcription)
- An [Anthropic API key](https://console.anthropic.com/) (for Claude)

### Install & Run

```bash
git clone https://github.com/jaczaar/voice-to-text.git
cd voice-to-text
npm install
npm start
```

On first launch, the Settings tab opens — paste your API keys and hit Save.

### Build as a standalone app

```bash
npm run build
```

This creates `Voice to Text.app` in `dist/mac-arm64/` and installs a copy to `~/apps/`. Drag it wherever you like.

> Note: the build is ad-hoc signed (no Apple Developer ID). On first open, right-click the app → **Open** to get past Gatekeeper.

## Features

- **Global shortcut** — works from any app, system-wide
- **Menu bar app** — no dock icon, lives in the top bar
- **History** — browse and copy past transcriptions
- **Configurable** — change the shortcut, toggle LLM revision on/off
- **Settings UI** — API keys stored locally, never bundled or uploaded

## Configuration

All settings are in the app's Settings tab:

| Setting | Default | Description |
|---------|---------|-------------|
| Global Shortcut | `Cmd+Shift+Space` | Toggle recording from any app |
| Revise with Claude | On | Post-process transcription with LLM |

API keys are stored in `~/Library/Application Support/voice-to-text/config.json` — never in the app bundle.

## Tech Stack

- **Electron** — desktop shell with global shortcuts
- **OpenAI `gpt-4o-mini-transcribe`** — speech-to-text
- **Claude Haiku 4.5** — text revision
- **Web Audio API / MediaRecorder** — audio capture
- No frameworks, no build tools, no bundler

## Privacy

- Audio is sent to OpenAI for transcription
- Transcribed text is sent to Anthropic for revision
- Nothing is stored on any server — only locally in your history file
- API keys never leave your machine

## License

MIT
