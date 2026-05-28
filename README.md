# Abdulhakeem — Personal Portfolio Website

> A bold, editorial magazine-style personal portfolio showcasing all 15 frontend projects. Built with pure HTML, CSS, and Vanilla JS — no frameworks, no build tools.

---

## ✨ Features

- **Hero Section** — Animated availability badge, live code block visual, stats
- **About Section** — Bio, education, business info in 4 info cards
- **Skills Grid** — 12 skills with animated progress bars (triggered on scroll)
- **Projects Gallery** — All 15 projects with category filter tabs
- **Contact Form** — Opens mailto with prefilled subject and message
- **Scroll Animations** — Staggered reveal with IntersectionObserver
- **Sticky Nav** — Shrinks on scroll, mobile hamburger menu
- **Dark Editorial Aesthetic** — Deep black background, gold accent, Playfair Display serif

---

## 🖥️ Live Demo

> **[View Live Demo](#)** ← *(replace with your GitHub Pages link)*

---

## 🚀 Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/portfolio.git
cd portfolio
open index.html
```

---

## 🌐 Deploy to GitHub Pages

1. Push to GitHub → **Settings → Pages → Source: main / root**
2. Your portfolio is live at: `https://YOUR_USERNAME.github.io/portfolio`

---

## 📁 Project Structure

```
portfolio/
├── index.html  ← Full single-page portfolio
├── style.css   ← Dark editorial styles, responsive
├── app.js      ← Projects data, skills, filter, animations
└── README.md
```

---

## 🔧 Customization Guide

### Update your info
Edit in `index.html`:
- Hero title and subtitle
- About section text
- Contact email and phone

### Update project links
In `app.js`, find the `PROJECTS` array and update each project's `live` and `github` fields:
```javascript
{ num:'01', title:'Chroma', live:'https://your-link.railway.app', github:'https://github.com/you/chroma', ... }
```

### Add/change skills
Edit the `SKILLS` array in `app.js`:
```javascript
{ icon:'🌐', name:'HTML5', level:'Expert', pct: 95 }
```

### Change accent color
Edit `--accent` in `style.css`:
```css
--accent: #e8c97a; /* gold — change to any color */
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Markup | HTML5 |
| Styles | CSS3 (custom properties, grid, IntersectionObserver) |
| Logic | Vanilla JavaScript (ES6+) |
| Animations | CSS transitions + IntersectionObserver API |
| Fonts | Google Fonts — Playfair Display, Manrope, Fira Code |

---

## 📄 License

MIT — free to use and modify.

---

## 👤 Author

**Abdulhakeem** — Pure Mathematics student & Software Developer
🖨️ Founder of **D'BEST Design & Prints** · Lagos, Nigeria

- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)

---

*Portfolio Project #15 of 15 — The final piece.*
