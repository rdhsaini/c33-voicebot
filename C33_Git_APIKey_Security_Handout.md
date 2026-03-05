# 🔐 GIT + API KEY SECURITY — C33 STUDENT HANDOUT
## Setup Guide: Protecting Your Code & Credentials

---

## WHY THIS MATTERS (The Horror Story)

A developer pushed their AWS API key to GitHub. Within 2 minutes, bots found it. Within 10 minutes, someone spun up crypto mining servers. The bill: ₹11,60,000 ($14,000) in 3 hours.

GitHub bots scan EVERY public commit within seconds looking for API keys. Your OpenAI key costs money when used. If someone steals it, YOU pay the bill.

**10 minutes of setup now saves you from a potential ₹50,000+ bill later.**

---

## THE 5 GOLDEN RULES

🔴 **RULE 1:** NEVER put API keys directly in your code files
🔴 **RULE 2:** NEVER commit `.env` to Git/GitHub
🔴 **RULE 3:** ALWAYS create `.gitignore` BEFORE your first commit
🔴 **RULE 4:** NEVER share your API key in WhatsApp/Slack/email
🔴 **RULE 5:** ALWAYS use environment variables for secrets

---

## STEP-BY-STEP SETUP

### STEP 1: Install Git

**Windows:**
1. Download from https://git-scm.com/download/win
2. Run installer → keep all defaults
3. Open Command Prompt, type: `git --version`
4. Should show: `git version 2.x.x`

**Mac:**
1. Open Terminal
2. Type: `git --version`
3. If not installed, it will prompt you to install Xcode tools → click Install

### STEP 2: Create a GitHub Account

1. Go to https://github.com
2. Sign up (free account is fine)
3. Verify your email
4. Remember your username — you'll need it

### STEP 3: Configure Git (One-Time Setup)

Open your terminal/command prompt:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### STEP 4: Create Your Project Folder Structure

For the **Streamlit chatbot** (Python):
```
my-chatbot/
├── .env              ← Your API key (NEVER committed)
├── .gitignore        ← Tells Git what to skip
├── app.py            ← Your chatbot code
└── requirements.txt  ← Python packages needed
```

For the **Voice bot** (Next.js):
```
c33-voicebot/
├── .env.local        ← Your API key (NEVER committed)
├── .gitignore        ← Tells Git what to skip
├── app/              ← Next.js app code
├── package.json      ← Node.js packages needed
└── README.md
```

### STEP 5: Create `.env` File (Your Secret Vault)

**For Python projects** — create a file called `.env`:
```
OPENAI_API_KEY=sk-proj-your-actual-key-here
```

**For Next.js projects** — create a file called `.env.local`:
```
OPENAI_API_KEY=sk-proj-your-actual-key-here
```

Format rules:
- ✅ No quotes around the key
- ✅ No spaces before or after `=`
- ✅ File name starts with a dot (`.env`)

### STEP 6: Create `.gitignore` FIRST (Critical!)

Create a file called `.gitignore` with this content:

**For Python projects:**
```
# Secrets
.env

# Python
__pycache__/
*.pyc
*.pyo
.venv/
venv/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

**For Next.js projects:**
```
# Secrets
.env
.env.local
.env*.local

# Dependencies
node_modules/

# Build
.next/
out/

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db
```

### STEP 7: Initialize Git & Make First Commit

```bash
# Navigate to your project folder
cd my-chatbot        # or cd c33-voicebot

# Initialize Git
git init

# Check status — .env should NOT appear (hidden by .gitignore)
git status

# If .env appears in the list → STOP! Your .gitignore is wrong.
# If .env does NOT appear → ✅ You're safe

# Add all files
git add .

# Commit
git commit -m "Initial commit - chatbot project"
```

### STEP 8: Push to GitHub

```bash
# Create a new repository on GitHub (click "+" → "New repository")
# Name it: c33-chatbot (or c33-voicebot)
# Keep it Public or Private (your choice)
# Do NOT initialize with README (you already have files)

# Connect your local folder to GitHub
git remote add origin https://github.com/YOUR-USERNAME/c33-chatbot.git

# Push your code
git branch -M main
git push -u origin main
```

### STEP 9: Verify Security

Go to your GitHub repo in the browser. Check:
- ✅ `.gitignore` is visible (this SHOULD be on GitHub)
- ✅ `.env` is NOT visible (this should be HIDDEN)
- ✅ Your code files are visible
- ❌ If you see `.env` → delete the repo and start over

---

## HOW TO USE THE KEY IN YOUR CODE

**Python (Streamlit chatbot):**
```python
# At the top of app.py
import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()  # Reads .env file
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
```

Install the dotenv package:
```bash
pip install python-dotenv
```

**Next.js (Voice bot):**
```javascript
// In API route files (app/api/chat/route.js)
import OpenAI from 'openai'

// Next.js automatically reads .env.local
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
```

No extra package needed — Next.js loads `.env.local` automatically.

---

## COMMON MISTAKES & FIXES

| Mistake | Fix |
|---|---|
| `.env` shows up in `git status` | Your `.gitignore` is wrong or was created AFTER you already tracked the file. Run: `git rm --cached .env` then commit. |
| Named file `env.txt` or `.env.txt` | Must be exactly `.env` (with dot, no extension). On Windows, File Explorer may hide extensions — use VS Code to create it. |
| Put quotes around key: `OPENAI_API_KEY="sk-..."` | Remove quotes. Just: `OPENAI_API_KEY=sk-...` |
| `.env` inside a subfolder | Must be in the ROOT of your project (same level as `app.py` or `package.json`) |
| Committed `.env` before creating `.gitignore` | Delete the GitHub repo. Create `.gitignore` first. Re-init. Re-push. Get a new API key (the old one is compromised). |
| Key doesn't load — getting "None" | Check: Is `.env` in the right folder? Did you install `python-dotenv`? Did you call `load_dotenv()`? |

---

## TEST YOUR SETUP

**Python — Quick Test:**
```python
import os
from dotenv import load_dotenv

load_dotenv()
key = os.getenv("OPENAI_API_KEY")
if key and key.startswith("sk-"):
    print(f"✅ Key loaded: {key[:12]}...")
else:
    print("❌ Key not found. Check your .env file.")
```

**Next.js — Quick Test:**
Create a test API route at `app/api/test/route.js`:
```javascript
import { NextResponse } from 'next/server'

export async function GET() {
  const key = process.env.OPENAI_API_KEY
  if (key && key.startsWith('sk-')) {
    return NextResponse.json({ status: 'ok', preview: key.substring(0, 12) + '...' })
  }
  return NextResponse.json({ status: 'error', message: 'Key not found' })
}
```
Then visit: `http://localhost:3000/api/test`

---

## EMERGENCY: I ACCIDENTALLY COMMITTED MY KEY!

1. **Don't panic** — but act fast
2. Go to https://platform.openai.com/api-keys
3. Delete the compromised key immediately
4. Create a new key
5. Update your `.env` with the new key
6. If the repo is public, delete the entire GitHub repository
7. Re-create with proper `.gitignore` FIRST
8. Tell your instructor

**Remember:** Once a key is on GitHub (even for 1 second), consider it compromised. Bots are faster than you.

---

## QUICK REFERENCE CHECKLIST

Before every `git push`:
- [ ] Is `.env` in `.gitignore`?
- [ ] Does `git status` hide `.env`?
- [ ] No API keys hardcoded in any `.py` or `.js` file?
- [ ] `.env` is in the root folder?
- [ ] Key loads correctly when you run the app?

---

*Prepared for C33 AI Accelerator Bootcamp | AceAI — A GarageLabs Tech Venture*
*If stuck: Ask in WhatsApp group (but NEVER share your actual key!)*
