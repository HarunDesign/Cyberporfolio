# HarunDesign_web — Cybersecurity Portfolio

A dark "field report" themed portfolio site for a cybersecurity engineer / ethical hacker brand, built with plain HTML, CSS, and JS — no build step, no framework, no backend required.

## Files

```
harundesign/
├── index.html              ← main site (hero, about, services, case files, certs, process, contact)
├── privacy-policy.html
├── terms-of-service.html
├── disclaimer.html
├── cookie-policy.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── netlify.toml             ← Netlify deploy config
```

## 1. Before you publish — swap these placeholders

- **Case files** (`index.html`, `#portfolio` section) — replace the 6 placeholder cases with real project write-ups.
- **Certifications** (`#certifications`) — replace with your real certs/dates, or remove the section if you don't have any yet.
- **Stats in hero** (`50+`, `120+`, `0`) — replace with real numbers once you have them, or keep conservative estimates.
- **GitHub / Upwork / WhatsApp links** — already wired to:
  - GitHub: `https://github.com/HarunDesign`
  - Upwork: `https://www.upwork.com/freelancers/~010db3297198b773c6`
  - WhatsApp: `https://wa.me/15853738345`
  - Contact email: `harundesign.web@gmail.com`

## 2. Activate the contact form (FormSubmit)

The contact form posts to `https://formsubmit.co/harundesign.web@gmail.com` — no signup, no backend.

**First submission only:** FormSubmit will send a confirmation email to `harundesign.web@gmail.com` asking you to activate that endpoint. Open the live site once it's deployed, submit the form with a test message, then check that inbox and click the activation link. After that, all future submissions land directly in the inbox.

## 3. Push the code to GitHub

If you don't already have a local copy of this folder, download it from this chat first, then in a terminal:

```bash
cd path/to/harundesign

# initialize git (skip if already a repo)
git init
git branch -M main

# stage and commit
git add .
git commit -m "Initial commit: HarunDesign_web portfolio"

# connect to your GitHub repo (create it first on github.com — see below)
git remote add origin https://github.com/HarunDesign/portfolio.git
git push -u origin main
```

**If the GitHub repo doesn't exist yet:**
1. Go to [github.com/new](https://github.com/new)
2. Repository name: `portfolio` (or anything you like — e.g. `harundesign-web`)
3. Keep it **Public** (so Netlify/GitHub Pages can read it)
4. Don't initialize with a README (you already have one) — leave "Add README" unchecked
5. Click **Create repository**, then run the `git remote add` + `git push` commands above using the URL GitHub shows you

## 4. Deploy on Netlify

1. Go to [app.netlify.com](https://app.netlify.com) and log in (you can sign in with your GitHub account directly)
2. Click **Add new site → Import an existing project**
3. Choose **GitHub**, authorize Netlify if prompted, then select your `portfolio` repository
4. Build settings:
   - **Build command:** leave blank (no build step needed)
   - **Publish directory:** `.` (the repo root — this matches `netlify.toml`)
5. Click **Deploy site**

Netlify will give you a live URL like `https://random-name-123.netlify.app` within seconds.

### Optional: cleaner subdomain
In **Site settings → Domain management → Options → Edit site name**, change it to something like `harundesign-web.netlify.app`.

### Optional: custom domain
If you buy a domain (e.g. `harundesign.dev`), add it under **Domain management → Add a domain** and follow Netlify's DNS instructions. Netlify provisions free HTTPS automatically.

## 5. Keeping it updated

Any time you edit files locally and want the live site to update:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Netlify auto-redeploys on every push to `main` — no extra steps needed.

## Notes

- No build tools, npm, or frameworks are required — this is static HTML/CSS/JS.
- The site is fully responsive (mobile hamburger nav, fluid grid breakpoints) and respects `prefers-reduced-motion`.
- Update the meta `description` tag in `index.html` and the favicon if you want a custom one beyond the placeholder "H/" mark.
