# Raj Sanjay Bichukale — Personal Portfolio

A zero-dependency, responsive personal portfolio built with **HTML5, CSS3, and vanilla JavaScript**. It ships with **two standalone visual themes (`UI1/` and `UI2/`)**—no Node.js, bundler, or build step required.

## Live Themes Included

| Folder | Design Direction | Highlights |
|---|---|---|
| **`UI2/`** *(Primary)* | **Obsidian Charcoal × Sunset Orange** | Split hero with unaltered blazer cutout, widescreen `1480px` layout, connected 4-stat bar, rotated focus card, tabbed Experience/Education/Certifications/Goals strip, **CampusAI** full-width Final Year Project spotlight, and a **13-topic grounded "Ask Raj" assistant** |
| **`UI1/`** | **Obsidian Charcoal × Molten Amber / Copper** | Bold poster layout (`Anton` + `Allura` + `Inter`), towering `PORTFOLIO` backdrop wordmark, 3-column hairline triptych (`Education & Skills` / `How I Build` / Quote card), perspective laptop footer, and grounded assistant |

## Features

- **Zero-build static architecture:** Open `UI2/index.html` or `UI1/index.html` directly in any browser—works offline or on GitHub Pages / Vercel / Netlify.
- **Data-driven customization (`data.js`):** All profile details, metrics, projects, experience, education, certifications, skills, and assistant Q&A entries live in one clean file per theme.
- **Featured Projects Showcase:**
  - **01 · CampusAI — Final Year Project** (highlighted spotlight with architecture flow, `Next.js 14`, `FastAPI`, `PostgreSQL + pgvector` 51 tables, and clearly distinguished implemented core vs. standalone synthetic AI/ML prototypes vs. planned integration)
  - **02 · Roamio – AI Travel Planner** (`Python`, `ChromaDB`, `Sentence Transformers`, `Google Gemini API`, `RAG`, route optimization)
  - **03 · Fruit & Vegetable Quality Detector** (`Python`, `PyTorch`, `CNN`, `Computer Vision`)
  - Every card and modal includes a ready-to-wire `repoUrl` slot for GitHub repository links.
- **Grounded "Ask Raj" Assistant (`UI2`):** Client-side keyword/token Q&A drawer with **13 quick topics** (`About`, `CampusAI`, `CampusAI Stats`, `Roamio`, `Quality Detector`, `FirebirdVR`, `Leadership`, `Skills`, `Education & SGPA`, `Certifications`, `Goals`, `Hobbies`, `Contact`), a `Reset` button, and custom dark Sunset-Orange scrollbars—zero API key needed and zero hallucinations.
- **Full Skills Matrix Modal & Interactive Contact:** Click-to-copy email and phone with toast feedback, plus clean **LinkedIn** and **GitHub** buttons (opening in a new tab without displaying raw URLs).
- **Responsive & Accessible:** Adapts across widescreen (`1920px+`), laptop (`1440px`), tablet, and mobile viewports with keyboard `Escape` modal handling and smooth scroll reveals.

## Project Structure

```text
Portfolio/
├── README.md
├── .gitignore
├── UI1/                    # Poster theme (Obsidian × Amber/Copper)
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   ├── data.js
│   └── assets/
└── UI2/                    # Primary theme (Obsidian Charcoal × Sunset Orange)
    ├── index.html
    ├── styles.css
    ├── script.js
    ├── data.js
    └── assets/
```

## Quick Start (Local)

1. **Direct open:** Double-click `UI2/index.html` (or `UI1/index.html`) in your browser.
2. **Optional local server (VS Code):** Install the *Live Server* extension, right-click `UI2/index.html`, and choose **Open with Live Server**.
3. **Optional local server (Python):**
   ```bash
   python -m http.server 4173
   # Open http://localhost:4173/UI2/index.html
   ```

## Customization Guide

Edit **`UI2/data.js`** (or **`UI1/data.js`**):

- **Add project GitHub repository links:** Fill each project's `repoUrl` field (e.g., `repoUrl: "https://github.com/BichukaleRaj/<repo-name>"`). Empty strings safely display `GitHub · Link coming soon`.
- **Swap portrait photo:** Drop an image into `UI2/assets/` and update `profile.portraitPath` (in `UI1`, update `profile.photoPath`).
- **Privacy toggles:** Set `showPhone: false` or `showSchoolScores: false` if you prefer hiding your phone number or 10th/12th percentages publicly.
- **Change theme colors:** Edit the CSS custom properties in the `:root` block at the top of `UI2/styles.css` (or `UI1/styles.css`).

## Deployment

### GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings → Pages → Build and deployment → Source: Deploy from a branch** (`main`, `/ (root)`).
3. Your themes will be served at:
   - `https://<username>.github.io/<repo-name>/UI2/`
   - `https://<username>.github.io/<repo-name>/UI1/`
   *(Tip: To serve `UI2` directly at the root URL, copy `UI2/*` into the repo root or add a root `index.html` redirect to `./UI2/`.)*

### Vercel / Netlify
Import the GitHub repo (no build command needed; set **Output Directory** to `UI2` to deploy `UI2` directly at the root domain).

## Privacy Checklist Before Making Repo Public

- Confirm whether you want your **phone number** (`+91 ...`), **HSC/SSC scores**, and raw backup images (`raj-*-original.jpg`) in `assets/` visible in a public repository.
- Add unused raw backup images to `.gitignore` if you prefer keeping only the final web portraits in Git.

## Contact

- **Email:** rajbichukale2607@gmail.com
- **Profiles:** [GitHub](https://github.com/BichukaleRaj) · [LinkedIn](https://www.linkedin.com/in/raj-bichukale-5306532b9/)
- **Location:** Pune, Maharashtra, India
