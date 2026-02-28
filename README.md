# 🥗 BMeals V2 — Precision Nutrition

> A GLP-1 aware, clinician-grade nutrition planning prototype.

[![Deploy to GitHub Pages](https://github.com/Vijayan16/Bmealsv2/actions/workflows/deploy.yml/badge.svg)](https://github.com/Vijayan16/Bmealsv2/actions/workflows/deploy.yml)

## 🌐 Live Demo

**[View on GitHub Pages →](https://YOUR_USERNAME.github.io/bmeals-v2/)**

---

## 📋 Overview

BMeals V2 is a precision nutrition platform prototype designed for patients on GLP-1 medications (Semaglutide, Tirzepatide, Liraglutide). It provides:

| Screen | Description |
|--------|-------------|
| **My Plan** | Patient dashboard with today's meals, macros, and weekly adherence |
| **Onboarding** | GLP-1 medication intake form (Step 5 of 6) |
| **Clinic Portal** | Clinician-facing patient roster with adherence metrics |
| **Audit Log** | Append-only, insert-only clinical output traceability log |
| **Rules Engine** | Versioned deterministic nutrition calculation rules |

---

## 🗂 Project Structure

```
bmeals-v2/
├── index.html          # Main HTML — all 5 screens
├── style.css           # All styles (extracted from inline)
├── app.js              # Navigation logic & chip interactions
├── .gitignore
└── .github/
    └── workflows/
        └── deploy.yml  # GitHub Pages auto-deploy
```

---

## 🚀 Deploying to GitHub Pages

### Option 1: Automatic (GitHub Actions — recommended)

1. Push this repository to GitHub
2. Go to **Settings → Pages → Source** and set to **GitHub Actions**
3. Every push to `main` will auto-deploy via `.github/workflows/deploy.yml`

### Option 2: Manual (gh-pages branch)

```bash
git checkout -b gh-pages
git push origin gh-pages
```

Then set Source to **Deploy from branch → gh-pages** in repo Settings.

---

## 💻 Running Locally

No build step required — open `index.html` directly in your browser, or use any static file server:

```bash
# Using Python (built-in)
python -m http.server 3000

# Using Node.js npx
npx serve .

# Using VS Code Live Server extension
# Right-click index.html → Open with Live Server
```

---

## 🎨 Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--forest` | `#0D2B1E` | Primary backgrounds, headings |
| `--moss` | `#1A4A30` | Secondary backgrounds |
| `--sage` | `#4A7C59` | Interactive elements, progress |
| `--mint` | `#7DB892` | Accents, nav active state |
| `--amber` | `#C8883A` | Warnings, alerts |
| `--gold` | `#E6B05A` | Highlights, logo accent |
| `--cream` | `#F7F3EC` | Page background |

Typography: **Fraunces** (headings) + **DM Sans** (body) via Google Fonts.

---

## ⚖️ Clinical Disclaimer

This is a **prototype / demo only**. It does not constitute medical advice. All patient data shown is entirely fictitious. Do not use for real clinical decisions.

---

## 📄 Licence

MIT © BMeals V2
