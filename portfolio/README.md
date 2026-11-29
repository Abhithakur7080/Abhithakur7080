<div align="center">
  <h1>⚡ Abhijeet Kumar — Developer Portfolio</h1>
  <p>An interactive, cyberpunk-inspired, modern web portfolio showcasing full-stack projects, skills, and experience.</p>

  <p>
    <a href="https://abhithakur7080.github.io/Abhithakur7080/" target="_blank">
      <img src="https://img.shields.io/badge/Live_Site-Visit_Portfolio-00E5FF?style=for-the-badge&logo=googlechrome&logoColor=black" alt="Live Demo" />
    </a>
    <img src="https://img.shields.io/badge/Status-Active_&_Maintained-brightgreen?style=for-the-badge" alt="Status" />
    <img src="https://img.shields.io/badge/Performance-Optimized-7C6FFF?style=for-the-badge" alt="Performance" />
  </p>
</div>

---

## ✨ Features

- **🌐 Interactive 3D Background**: Powered by [Three.js](https://threejs.org/) and [Vanta.js](https://www.vantajs.com/) (Net animation effect) that reacts dynamically to cursor movements.
- **💎 Glassmorphic & Modern Dark UI**: Sleek contrast with neon accents (`#7C6FFF`, `#00E5FF`), backdrop filters, custom scrollbars, and fluid typography.
- **🃏 3D Parallax Tilt Cards**: Integrated with [Vanilla Tilt](https://micku7zu.github.io/vanilla-tilt.js/) for physics-based 3D depth on hover.
- **🎯 Dynamic Project Filtering**: Instant client-side filtering by category (All, Full Stack, Frontend, AI/ML).
- **📬 Working Contact Form**: Integrated with [EmailJS](https://www.emailjs.com/) for direct, serverless email delivery without a dedicated backend server.
- **📱 Fully Responsive**: Flawlessly adapts across mobile phones, tablets, and 4K displays.

---

## 🛠️ Built With

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript_ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
  <img src="https://img.shields.io/badge/EmailJS-FF6C37?style=for-the-badge&logo=mailgun&logoColor=white" alt="EmailJS" />
</p>

---

## 📁 Directory Structure

```
portfolio/
├── index.html            # Main semantic HTML5 markup
├── style.css             # Theme variables, layouts, animations, media queries
├── script.js             # Three.js / Vanta init, tilt configs, contact handler, filters
├── profile.png           # Developer avatar image
├── Abhijeet_Kumar_Resume.pdf   # Direct CV download bundled with the portfolio
└── README.md             # Documentation & setup instructions
```

---

## 🚀 Local Development Setup

To preview and work on this portfolio locally, you can use any static file server:

### Option 1: VS Code Live Server (Fastest)
1. Open the project folder in VS Code.
2. Right-click on `index.html` inside `portfolio/`.
3. Select **"Open with Live Server"**.

### Option 2: Python 3 Built-in Server
```bash
# Navigate to the portfolio folder
cd portfolio

# Start server
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser.

### Option 3: Node.js `npx serve`
```bash
npx serve portfolio
```

---

## 🌐 Deployment Details

This portfolio is automatically deployed using **GitHub Pages** via the GitHub Actions workflow in [`.github/workflows/static.yml`](../.github/workflows/static.yml).

- Every commit pushed to the `main` branch automatically triggers a build and publishes to:
  👉 **`https://abhithakur7080.github.io/Abhithakur7080/`**
