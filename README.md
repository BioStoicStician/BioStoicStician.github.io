# Sakib Abrar Hossain — Personal Academic Website

Static personal website for **Sakib Abrar Hossain**, PhD Researcher in Computational Systems Biology at the [Babu Lab](https://babulab.ca/), Department of Biochemistry, University of Regina.

Built with zero-dependency HTML, CSS, and JavaScript for instant loading and effortless deployment on **GitHub Pages**.

## Project Structure

- `index.html` — Semantic page layout and metadata
- `css/style.css` — Responsive academic editorial theme with light/dark mode
- `js/data.js` — Central content configuration (profile, bio, keywords, research pillars, publications, experience, education)
- `js/main.js` — Section rendering, publication filtering/search, theme toggle, and interactive PPI network canvas
- `.github/workflows/deploy.yml` — Automated GitHub Pages deployment workflow
- `.nojekyll` — Serves static files directly on GitHub Pages

## Quick Customization

Edit [`js/data.js`](js/data.js) to update any content without touching HTML:

1. **Email, headshot photo, and CV PDF:** Set `profile.email`, `profile.photo` (e.g., `"assets/profile.jpg"`), and `profile.cvUrl` (e.g., `"assets/CV.pdf"`).
2. **Education details:** Add university names and graduation years for your **M.S. in Computer Science and Engineering** and **B.S. in Biomedical Engineering** entries in `education`.
3. **Experience & Publications:** Add or edit items in `experience` and `publications`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## Deploy to GitHub Pages

1. Create a GitHub repository named `BioStoicStician.github.io` (for a root site at `https://biostoicstician.github.io`) or `personal_site` (for `https://biostoicstician.github.io/personal_site`).
2. Push this folder to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "Initial personal website"
   git branch -M main
   git remote add origin https://github.com/BioStoicStician/<repo-name>.git
   git push -u origin main
   ```
3. On GitHub, go to **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will publish your site automatically on every push to `main`.
