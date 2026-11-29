# 💻 Personal Portfolio Website

This folder contains the source code for Abhijeet Kumar's personal developer portfolio website.

## 🚀 Live Demo
- **URL**: [https://abhithakur7080.github.io/Abhithakur7080/](https://abhithakur7080.github.io/Abhithakur7080/)

---

## 🛠️ Tech Stack & Libraries
- **Markup & Styling**: HTML5, Modern CSS3 (CSS Variables, Flexbox, Grid, Glassmorphism)
- **Scripting**: Vanilla JavaScript (ES6+)
- **Interactive 3D / Animations**:
  - [Three.js](https://threejs.org/) - 3D scene rendering
  - [Vanta.js](https://www.vantajs.com/) (Net effect) - Animated background mesh
  - [Vanilla Tilt](https://micku7zu.github.io/vanilla-tilt.js/) - 3D parallax tilt effects on cards
- **Forms & Integration**:
  - [EmailJS](https://www.emailjs.com/) - Direct client-side email delivery
- **Icons & Typography**:
  - FontAwesome 6, Google Fonts (Outfit, Inter, JetBrains Mono)

---

## 📁 Folder Contents
```
portfolio/
├── index.html            # Main HTML document
├── style.css             # Main styling, themes, animations, responsive queries
├── script.js             # Interactive logic, 3D setup, project filters, EmailJS integration
├── profile.png           # Profile photo
├── bg-gif.mp4            # Background visual asset
├── Abhijeet_resume.pdf   # Downloadable CV bundled with portfolio
└── README.md             # This documentation
```

---

## 🏃‍♂️ How to Run Locally
You can run this portfolio locally with any static web server:

### Option 1: VS Code Live Server
Right-click `index.html` and click **"Open with Live Server"**.

### Option 2: Python HTTP Server
```bash
# Navigate to portfolio folder
cd portfolio

# Run server on port 8000
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

### Option 3: Node.js `serve` / `npx`
```bash
npx serve portfolio
```
