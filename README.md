# Behind The Scroll — AI Algorithm Telemetry & Experiment

An interactive cybernetic experience demonstrating real-time social media recommendation engines and behavioral pattern recognition. This project showcases how AI algorithms analyze user behavior through a visually stunning, neon-infused interface.

## 🎯 Project Overview

**Behind The Scroll** is an educational web application that visualizes the mechanics of AI-driven recommendation systems. Through animated data streams, particle effects, and interactive telemetry, users experience how algorithms predict and influence user behavior in real-time.

### Key Features

- **Real-time Algorithm Simulation** — Interactive demonstration of recommendation engine behavior
- **Cybernetic UI** — Ultra-modern design with neon aesthetics and glassmorphism
- **Animated Telemetry** — Live data visualization with streaming particles and counter animations
- **Responsive Design** — Optimized for desktop and mobile devices
- **Behavioral Analytics** — Visual representation of user pattern recognition

## 📁 Project Structure

```
.
├── index.html          # Main HTML structure & semantic markup
├── style.css           # Core styling with CSS custom properties & glassmorphism
├── animations.css      # Animation keyframes & transition effects
├── script.js           # Interactive logic & DOM manipulation
├── update_html.ps1     # PowerShell automation script
└── README.md           # This file
```

## 🎨 Design System

The project uses a sophisticated color palette and design tokens:

- **Primary Background:** Deep space black (`#07090e`)
- **Accent Colors:** Vibrant neon yellow (`#d9ff4a`), cyan (`#00f0ff`), and pink (`#ff2a85`)
- **Typography:** JetBrains Mono, Plus Jakarta Sans, Space Grotesk (via Google Fonts)
- **Effects:** Glassmorphism panels, particle animations, glowing text effects

## 🚀 Getting Started

### Prerequisites

No build process or dependencies required! This is a vanilla HTML/CSS/JavaScript project.

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server for best results

### Running Locally

1. **Using Python (Recommended):**
   ```bash
   python -m http.server 8000
   # or for Python 2
   python -m SimpleHTTPServer 8000
   ```
   Then navigate to `http://localhost:8000`

2. **Using Node.js:**
   ```bash
   npx http-server
   ```

3. **Direct File Access:**
   - Simply double-click `index.html` to open in your browser
   - Some features may be limited due to browser CORS restrictions

## 📜 File Descriptions

### `index.html`
- Semantic HTML5 structure
- Links to external fonts (Google Fonts)
- Markup for landing section, observation overlays, and interactive elements
- Accessibility attributes for screen readers

### `style.css`
- CSS custom properties (variables) for consistent theming
- Glassmorphism design patterns
- Responsive layouts with media queries
- Shadow and blur effects for depth

### `animations.css`
- Keyframe animations for particles, text, and UI elements
- Smooth transitions and staggered timing
- Performance-optimized animations

### `script.js`
- Particle generation and animation logic
- Counter value animations
- DOM event handling and interactivity
- Data stream visualization

### `update_html.ps1`
- PowerShell automation script (Windows-specific)
- Use case: Batch updates or deployment automation

## 🎮 Interactive Elements

- **Observation Overlay:** Real-time system observations
- **Particle System:** Animated background particles with multiple color variants
- **Data Streams:** SVG-based visual representation of data flow
- **Counters:** Animated numerical displays with smooth transitions
- **Toast Notifications:** Non-intrusive user feedback system

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |

## 🔧 Customization

### Colors & Theme
Edit the CSS custom properties in `style.css`:
```css
:root {
  --accent-neon: #d9ff4a;      /* Change neon yellow */
  --accent-cyan: #00f0ff;       /* Change cyan accent */
  --text-primary: #f8fafc;      /* Change text color */
}
```

### Animation Speed
Modify animation durations in `animations.css` to speed up or slow down effects.

### Particles
In `script.js`, adjust the `particleCount` and animation properties in the `generateBackgroundParticles()` function.

## 📱 Responsive Behavior

The application adapts to different screen sizes:
- **Mobile:** Reduced particle count, optimized touch interactions
- **Desktop:** Full particle effects, expanded interface

Breakpoint: `768px` (common tablet/mobile threshold)

## 🎓 Educational Value

This project demonstrates:
- CSS Grid and Flexbox layouts
- CSS animations and keyframes
- SVG manipulation with JavaScript
- DOM event handling
- Responsive web design principles
- Modern design aesthetics

## ⚖️ License

[Add your license information here]

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs or suggest improvements
- Enhance animations or visual effects
- Optimize performance
- Add new features

## 📞 Support

For questions or issues, please refer to the project documentation or create an issue in the repository.

---

**Version:** 2.5  
**Last Updated:** 2026-08-30

Made with ✨ and cybernetic precision.
