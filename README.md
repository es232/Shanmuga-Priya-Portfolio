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
   http://localhost:5173/
   ```

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts Vite dev server with Hot Module Replacement |
| `npm run lint` | Runs ESLint across all JavaScript/JSX files |
| `npm run build` | Builds the optimized production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally (`http://localhost:4173/`) |

---

## Project Structure

- `netlify.toml` — Netlify build command (`npm run build`), publish directory (`dist`), and SPA redirect rules
- `index.html` — Includes the static hidden Netlify form stub (`name="contact"`) for form detection
- `src/data/portfolioData.js` — Centralized resume, experience, freelance mandates, skills, tools, and contact data
- `src/components/` — Section layers (`Hero`, `About`, `Experience`, `Skills`, `Education`, `Contact`) and shared UI (`Navigation`, `Preloader`, `AmbientBackdrop`, `LayerDots`, `CustomCursor`, `MobileSocialFab`)
- `src/context/` — Full-viewport layer navigation state (`ScrollContext.jsx`, `useLayer.js`)
- `public/favicon.svg` — Custom gold `SP` monogram favicon

---

## Deploying to Netlify & Enabling Email Alerts

1. Push your latest commits to GitHub (`main` branch).
2. In **Netlify**, click **Add new site → Import an existing project** and select your repository (`netlify.toml` automatically sets `npm run build` and `dist`).
3. After the first deploy completes, open **Forms** in your Netlify site dashboard and verify that the **`contact`** form appears.
4. Go to **Site configuration → Notifications → Emails and webhooks → Add notification → Email notification**:
   - **Event to listen for:** `New form submission`
   - **Email to notify:** `shanmugapriyaguruu@gmail.com`
   - **Form:** `contact`
5. Submit a test message from the live **Connect** section to verify the inbox alert arrives.
