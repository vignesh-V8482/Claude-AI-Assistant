# Claude AI Assistant — Penpot Plugin

Chat with Claude AI directly inside Penpot.
Ask design questions, fix scroll issues, analyse layers — without leaving your design tool.

## Install (3 steps)

### Step 1 — Serve the plugin
```bash
cd public/
npx serve .
# → http://localhost:3000
```

### Step 2 — Open Plugin Manager in Penpot
Press **Ctrl + Alt + P** inside Penpot

### Step 3 — Install
Paste: `http://localhost:3000/manifest.json` → click Install

---

## First time use
1. Open the plugin from the Penpot plugins menu
2. Click **⚙ API Key** and enter your Anthropic API key (`sk-ant-...`)
3. Get a free key at https://console.anthropic.com
4. Start chatting!

## Features
- 💬 Full Claude AI chat inside Penpot
- 🎯 Auto-reads your selected frame/layer as context
- 🔧 Fixes scroll, clip content, auto layout issues
- 📋 Explains Penpot features in exact Penpot terms
- 📌 Quick suggestion chips for common questions
- 🗂 Conversation memory (last 20 turns)
