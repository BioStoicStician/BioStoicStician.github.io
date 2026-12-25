# Sakib Abrar Hossain — Personal Portfolio

Hi there! This is the GitHub repository for my personal portfolio website: **[biostoicstician.github.io](https://biostoicstician.github.io/)**.

## Profiles

- **Google Scholar:** [TB1ACNsAAAAJ](https://scholar.google.com/citations?user=TB1ACNsAAAAJ)
- **ResearchGate:** [Sakib-Hossain-27](https://www.researchgate.net/profile/Sakib-Hossain-27)
- **ORCID:** [0000-0002-5000-761X](https://orcid.org/0000-0002-5000-761X)
- **LinkedIn:** [sakib-abrar-hossain-765773185](https://www.linkedin.com/in/sakib-abrar-hossain-765773185/)

---

## Feel Free to Reuse This Site

You are welcome to fork or reuse this site as a template for your own academic or personal portfolio. It is built with plain HTML, CSS, and JavaScript (no build step or framework dependencies) and deploys directly on **GitHub Pages**.

### How to Set It Up for Yourself

1. **Fork or clone the repository**
   - Rename your repository to `<your-username>.github.io` if you want it served at `https://<your-username>.github.io/`.

2. **Replace the profile content**
   - **`js/data.js`** — Update your name, bio, publications, portals, experience, education, and profile links.
   - **`data/repositories.json`** — Replace the curated repositories with your own, then run:
     ```bash
     python3 tools/sync_repositories.py
     ```
     to refresh the inline data, JSON-LD metadata, and `<noscript>` fallback in `index.html`.
   - **`index.html`** — Update the page `<title>`, meta tags, Schema.org JSON-LD, introduction, Research & Interests text, hero figures, and remove or replace the Google Analytics (`G-...`) and `google-site-verification` tags.
   - **`profile.json`** — Replace the identifiers, research contributions, and DOI list with your own.
   - Then build the text version for AI agents (`ai/index.html`, `llms.txt`, and the shared fields of `profile.json`) from the files above:
     ```bash
     node tools/build_ai.mjs
     ```
     Do not edit `ai/index.html` or `llms.txt` by hand. The deploy workflow runs this command as well.
   - **`js/research-figures.js`** — The six Research & Interests galleries. Replace the slide entries and corresponding fallback images in `index.html`. The controls are in `js/research-gallery.js` and the canvas animations in `js/research-viz.js`. The scientific figures have [separate credits and reuse terms](assets/research/CREDITS.md).
   - **`assets/`** — Swap in your own favicon, Open Graph card (`og-card.png`), and portal/study figures.

3. **Preview locally**
   ```bash
   python3 -m http.server 8000
   ```
   Open `http://localhost:8000` in your browser.

4. **Deploy to GitHub Pages**
   - Push your changes to the `main` branch.
   - In your repository on GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
   - The included workflow (`.github/workflows/deploy.yml`) will automatically build and publish your site on every push to `main`.
