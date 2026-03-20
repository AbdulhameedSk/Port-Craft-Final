# PortCraft 🚀
### AI-Powered Resume & Portfolio Builder

PortCraft is a fully-featured, production-ready resume and portfolio builder with AI superpowers — built with React + Vite.

---

## ✨ Features

### 📄 Resume Builder
- **4 LaTeX-matched templates** — Indian LaTeX, Harshibar Style, TCCV Two-Column, Paracol Elegant
- **🎨 Colour theme picker** — 4 presets + custom colour wheel per template
- **Live side-by-side preview** — resume updates as you type every field
- **✏️ Inline edit mode** — click text directly in the preview to edit it
- **🖼️ Profile photo** — optional, only renders if uploaded
- **📊 Skills progress bars** — optional level slider per skill (0 = hidden)
- **🎓 Professional summary** — with word/char count indicator
- **🔢 Word count** — live counter on every bullet textarea
- **↕️ Drag to reorder** — drag cards to reorder experience/projects
- **🔁 Undo / Redo** — 50-step history (Ctrl+Z / Ctrl+Y)

### 🤖 AI Features
- **✨ AI Write bullets** — generates strong impact bullets from job title
- **💡 AI Rewrite** — rewrites existing weak bullets with metrics and action verbs
- **🔗 LinkedIn Auto-Fill** — paste URL/username, AI fills entire profile
- **📄 PDF upload** — drag & drop resume PDF, AI parses all fields
- **📊 Resume Score** — AI scores 0–100 with per-section breakdown + tips
- **🧠 Interview Q&A Prep** — 9 tailored questions with model answers
- **🔍 Job Matches** — real web-searched job listings with Apply buttons
- **🌍 Translate** — 12 languages (German, French, Hindi, Japanese, Arabic, etc.)
- **🎯 Tailor to JD** — rewrites entire resume to match a job description
- **💬 Floating AI Chat** — ask anything about your resume (bottom-right ✦ button)

### 🛠️ Tools & Productivity
- **💾 Auto-save** — survives page refresh via browser storage
- **📝 Versions** — save/load/delete up to 8 named snapshots
- **🌐 Export HTML** — download standalone resume HTML file
- **📧 Email Resume** — opens mail client with pre-filled subject + body
- **🔗 Share Link** — encodes full profile as URL param
- **📋 Sample Fill** — one-click loads a complete sample profile
- **🗑️ Clear All** — wipe everything and start fresh

### ⌨️ Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Ctrl+Z` | Undo |
| `Ctrl+Y` / `Ctrl+Shift+Z` | Redo |
| `Ctrl+S` | Save version |
| `Ctrl+P` | Print / PDF |

### 🌐 Portfolio Builder
- 8 Three.js / CSS portfolio templates (run locally)
- Zoro 3D, Galaxy, Terrain, Prism, Nebula, Aurora, Brutalist, Bento

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- An [Anthropic API key](https://console.anthropic.com/)

### Installation

```bash
# 1. Clone or unzip the project
cd portcraft

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env
# Edit .env and add your Anthropic API key

# 4. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
# Output is in the dist/ folder — deploy to Vercel, Netlify, etc.
```

---

## 📁 Project Structure

```
portcraft/
├── index.html              # HTML entry point
├── vite.config.js          # Vite configuration
├── package.json            # Dependencies
├── .env.example            # Environment variable template
├── .gitignore
├── README.md
└── src/
    ├── main.jsx            # React entry point
    └── App.jsx             # Main application (all components)
```

---

## 🔑 API Key Setup

PortCraft uses the **Anthropic Claude API** for all AI features. The API key is called directly from the browser (suitable for personal use / demos).

> ⚠️ **For production deployment**: Move API calls to a backend proxy to keep your key secure.

1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Create an API key
3. Add it to your `.env` file as `VITE_ANTHROPIC_API_KEY`

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool & dev server |
| Claude Sonnet | AI (bullets, scoring, translate, chat) |
| Browser Storage API | Auto-save & versions |
| HTML/CSS | Resume rendering (iframe srcDoc) |

---

## 📋 Resume Templates

| Template | Style | Best For |
|----------|-------|----------|
| Indian LaTeX | Serif, small-caps sections, bordered edu table | Indian academic / tech |
| Harshibar | Sans-serif, centered header, grey rules | US/global ATS-friendly |
| TCCV Two-Column | Dark banner, two-column layout, accent colour | European CV style |
| Paracol Elegant | Serif, 65/35 split, small-caps sections | Academic / research |

---

## 📜 License

MIT — free for personal and commercial use.

---

Built with ❤️ using React + Claude AI
