# كدبه ولا حقيقه؟ 💗

Web version of the ConsoleApp2 console app — one static page, no dependencies.

## Run locally
```bash
npm run dev        # http://localhost:3000 (serves public/)
npm run preview    # builds dist/ and serves it, same as production
```

## Deploy to GitHub Pages
1. Push this folder as the root of a GitHub repo (branch `main`).
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/pages.yml` and publishes to
   `https://<user>.github.io/<repo>/`.
