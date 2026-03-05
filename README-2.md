# C33 VoiceBot 🎙️

A Next.js voice bot with two distinct AI personas powered by Claude.

## Personas

### Andrea ◈
- Calm, sharp, young woman
- Free speech advocate
- Right-leaning / individual liberty
- Gold aesthetic

### Marcus ◉
- Dramatic, passionate man
- Environmentalist & left-leaning
- Traditional values
- Green aesthetic

## Setup

1. Install dependencies:
```bash
npm install
```

2. Add your API key to `.env.local`:
```
ANTHROPIC_API_KEY=sk-ant-xxxxxxxxx
```

3. Run the app:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Features
- 🎤 Voice input (Chrome recommended)
- 🔊 Text-to-speech output
- 💬 Persistent chat history per persona
- ✨ Dynamic UI that changes with each persona
