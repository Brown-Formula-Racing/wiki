# Team Engineering Wiki

A static engineering documentation site built with **[MkDocs](https://www.mkdocs.org/)** and **[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)**, ready for **GitHub Pages**.

## Local Development

```powershell
# 1. Create and activate virtual environment (first time)
python -m venv .venv
.\.venv\Scripts\pip.exe install -r requirements.txt

# 2. Start live-reloading preview server
.\.venv\Scripts\mkdocs.exe serve
```

Then open `http://127.0.0.1:8000` in your browser.

## Replacing the Logo Placeholder

Replace `docs/assets/logo.svg` with your team's logo (SVG or PNG). If you use a different filename, update `theme.logo` and `theme.favicon` in `mkdocs.yml`.

## Deploying to GitHub Pages

1. Push this repository to GitHub (default branch `main`).
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the wiki automatically.
5. (Optional) Uncomment and update `site_url`, `repo_url`, and `repo_name` in `mkdocs.yml`.
