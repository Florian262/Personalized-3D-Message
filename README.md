# 🌌 Celestial Journey — 3D Interactive Custom Gift

An immersive, premium 3D web experience designed to take a partner or loved one on a progressive, scroll-driven visual journey through celestial particle fields that morph in real-time to reflect the stages of a relationship, culminating in an extractable custom love letter and a 3D advice star constellation.

This project is built as a Single Page Application using **Three.js** (WebGL particle shaders) and **Anime.js** for smooth, physics-inspired UI and text transitions.

---

## ✨ Features

- **Dynamic Customizer Overlay**: Configures the entire experience directly on-screen before sharing.
  - **Bilingual Interface**: Seamlessly toggles between English and Albanian (`en` / `sq`).
  - **Presets**: Configured with ready-to-go templates for **Anniversaries (Përvjetor)** and **Birthdays (Ditëlindje)**.
  - **Spiritual Themes**: Supports customized text, quotes, and layouts styled for **General**, **Muslim**, and **Christian** templates.
- **Base64 Unicode-Safe Sharing**: Generates a shareable URL that encodes the complete customized gift state directly in the query parameters (no server or database database required!).
- **GPU Shader Particle System**: Renders over 100,000 glowing particles in a custom coordinate space that morphs smoothly between:
  - Cosmic Dust background
  - Custom Splash text (Title & Date)
  - 3D Advice/Blessing Constellation (dynamic top, left, right, and bottom key terms)
- **Royal Interactive Envelope**: A virtual, physically-responsive envelope that opens dynamically on click, sliding out the love letter sheets with premium staggered, word-by-word fade-in typography.
- **Bilingual Onboarding Helpers**:
  - **Orientation Helper**: Advises mobile users to rotate their phone to landscape mode for the best visual experience (can be bypassed with a single tap).
  - **Scroll Gesture Guide**: Appears when timeline scrolling is unlocked, showing an animated guide that dismisses on first scroll/swipe.
- **Offline PWA Capabilities**: Built-in Service Worker logic for caching essential static assets, custom fonts, and styling.
- **Mobile First Responsive Design**: Optimized margins, layout components, and text dimensions specifically for smooth touch interaction and viewports on mobile phones.

---

## 🛠️ Project Structure

- `index.html` — The main layout, overlay elements, onboarding dialogs, and envelope markup.
- `main.js` — The WebGL/Three.js particle engine, custom vertex/fragment shaders, customizer logic, state sharing encodings, and AnimeJS layout transitions.
- `style.css` — Standard styling, layout systems, glassmorphism templates, animations, and media queries for responsive layouts.
- `tropea/` — Typography directory housing custom display fonts (`Tropea Regular.otf`, `Tropea Regular.ttf`).
- `public/` — Public directory containing ambient audio tracks, favicons, and icons.

---

## 🚀 Setup & Local Development

This project uses **Vite** for rapid development, HMR (Hot Module Replacement), and production bundling.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd <project-directory>
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Development Server
Run the local dev server:
   ```bash
   npm run dev
   ```
Open the local URL (usually `http://localhost:5173/`) in your browser to run the customizer.

### Production Build
Compile and bundle the project for production:
   ```bash
   npm run build
   ```
The output files will be built into the `dist/` directory.

### Preview Build
Locally preview the built production bundle:
   ```bash
   npm run preview
   ```

---

## 📄 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
