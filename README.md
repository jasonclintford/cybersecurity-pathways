# Cybersecurity Pathways (Static Site)

Cyberpunk-themed beginner cybersecurity pathways website with a practical 6-12 month roadmap, domain deep dives, certification guidance, and skill/lab execution plans. Live URL: https://jasonclintford.github.io/cybersecurity-pathways/

## Pages

- `index.html` - primary roadmap and fundamentals
- `domains.html` - domain overview (blue team, red team, cloud, appsec, grc)
- `certifications.html` - certification ladder and strategy
- `skills-labs.html` - skills matrix, labs, and portfolio blueprint

## Project Structure

- `assets/css/styles.css` - shared styling and responsive cyberpunk UI
- `assets/js/data.js` - centralized research-backed content model
- `assets/js/main.js` - shared page rendering logic
- `research-sources.md` - source attribution and research notes

## Run Locally

Open `index.html` directly in a browser, or use a local static server.

## Deploy to GitHub Pages

1. Initialize git and commit:
   ```bash
   git init
   git add .
   git commit -m "feat: add cybersecurity pathways static site"
   ```
2. Create and push repo:
   ```bash
   gh repo create <repo-name> --public --source=. --push
   ```
3. Enable Pages from `main` branch root:
   ```bash
   OWNER=$(gh api user --jq '.login')
   gh api repos/$OWNER/<repo-name>/pages -X POST -f build_type=legacy -f source='{"branch":"main","path":"/"}'
   ```
4. Access URL:
   `https://<owner>.github.io/<repo-name>/`

If Pages is already enabled in repository settings, pushing updates to `main` will rebuild the site automatically.
