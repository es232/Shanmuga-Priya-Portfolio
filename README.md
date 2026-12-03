# Shanmuga Priya G — Portfolio Website

A luxury dark-and-gold storytelling portfolio built with React, Vite, GSAP, and Lucide icons for **Shanmuga Priya G** (B2B Digital Marketing & Demand Generation Specialist).

---

## Prerequisites

- **Node.js** `v18+` (recommended `v20+`)
- **npm** `v9+`

---

## Installation & Local Development

1. **Clone the repository** (or open the project folder):

   ```bash
   git clone https://github.com/es232/Shanmuga-Priya-Portfolio.git
   cd Shanmuga-Priya-Portfolio
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the local development server:**

   ```bash
   npm run dev
   ```

4. **Open in your browser:**

   ```text
   http://localhost:5173/Shanmuga-Priya-Portfolio/
   ```

   > Note: `vite.config.js` configures `base: '/Shanmuga-Priya-Portfolio/'` for GitHub Pages hosting, so the local app is served under that subpath.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server with Hot Module Replacement |
| `npm run lint` | Runs ESLint across all JavaScript/JSX files |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally (`http://localhost:4173/Shanmuga-Priya-Portfolio/`) |
| `npm run deploy` | Builds `dist/` via `predeploy` and publishes to the `gh-pages` branch |

---

## Project Structure

- `src/data/portfolioData.js` — Centralized resume, experience, freelance mandates, skills, tools, and contact data
- `src/components/` — Section layers (`Hero`, `About`, `Experience`, `Skills`, `Education`, `Contact`) and shared UI (`Navigation`, `Preloader`, `AmbientBackdrop`, `LayerDots`, `CustomCursor`, `MobileSocialFab`)
- `src/context/` — Full-viewport layer navigation state (`ScrollContext.jsx`, `useLayer.js`)
- `public/favicon.svg` — Custom gold `SP` monogram favicon

---

## Deploying to GitHub Pages

1. Verify `homepage` in `package.json` (`https://es232.github.io/Shanmuga-Priya-Portfolio`) and `base` in `vite.config.js` (`/Shanmuga-Priya-Portfolio/`).
2. Run linting and verify the production build:

   ```bash
   npm run lint
   npm run build
   ```

3. Deploy to GitHub Pages:

   ```bash
   npm run deploy
   ```

4. In your GitHub repository, open **Settings → Pages** and confirm **Source** is set to **Deploy from a branch** → **`gh-pages`** (`/(root)`).
