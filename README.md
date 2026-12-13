# Mateo Cioppa — Cybersecurity & Systems Portfolio

> **Live Deployment:** [mateocioppa.vercel.app](https://mateocioppa.vercel.app/)  
> **Identity:** Computer Engineering Student @ UNLP · Cybersecurity, AppSec, Linux Systems & Applied AI · Former CTO @ OrbitUp

---

## Overview & Architecture

Personal engineering and security portfolio showcasing zero-dependency Python tooling (`cyber-portfolio`), verified wargame/lab tracks, production AppSec engineering (OrbitUp), and printable A4 CVs.

### Tech Stack
- **Core:** Semantic HTML5, CSS3 Custom Properties, Vanilla ES6+ JavaScript.
- **3D Visualization:** Three.js (r128) wireframe geodesic icosahedron with pointer-reactive parallax and dual orbital rings.
- **Interactive Modules:** Live CLI output switcher + copy-to-clipboard for `cyber-portfolio`, stack domain filter, scroll progress bar, and OrbitUp showcase tabs.
- **Typography:** Cormorant Garamond (Editorial Serif), Hanken Grotesk (Sans), JetBrains Mono (Technical Monospace).
- **Deployment:** Vercel static edge delivery.

---

## Repository Structure

```text
portfolio/
├── index.html            # Main cybersecurity & engineering portfolio
├── cv-cyber.html         # Printable A4 Cybersecurity & Systems CV
├── cv.html               # Printable A4 Product/Full-Stack CV
└── assets/
    ├── certificates/     # Verified PDF credentials
    ├── css/
    │   └── main.css      # Monochrome theme, interactive CLI & responsive rules
    ├── js/
    │   └── main.js       # Three.js core, CLI switcher, stack filter & scrollspy
    └── img/              # Production screenshots (OrbitUp ecosystem)
```

---

## Local Development

```bash
python3 -m http.server 3000
```
