# Rohit Luniya — Interactive Portfolio

A minimal, light-mode, zero-build portfolio ready to deploy anywhere and easy to edit in one file.

## Quick Customization (No Coding Setup Needed)

Open **`data.js`** in any editor (VS Code, Notepad, or GitHub's web editor) to update:
- **Profile & Contact**: `email`, `location`, `headline`, `bio`, `resumeUrl` (drop your PDF into `assets/resume.pdf` and set `resumeUrl: "assets/resume.pdf"`).
- **Education & Experience**: Replace the `EDIT:` fields with your university, degree, GPA, and past roles from your LinkedIn/resume.
- **Projects**: All 11 repositories from `github.com/rohitl30` are already included; add or reorder items in `projects`.
- **Colors / Theme**: Adjust CSS variables at the top of `styles.css` (`:root`).

## Preview Locally

You can open `index.html` directly in your browser, or run a local static server:

```powershell
cd C:\Users\rohit\.gemini\antigravity\scratch\rohit-portfolio
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Go Live in 2 Minutes (Free)

### Option 1: GitHub Pages (`https://rohitl30.github.io`)
1. Create a public repository on GitHub named **`rohitl30.github.io`**.
2. Push this folder to the `main` branch:
   ```powershell
   git init
   git add .
   git commit -m "Launch interactive portfolio"
   git branch -M main
   git remote add origin https://github.com/rohitl30/rohitl30.github.io.git
   git push -u origin main
   ```
3. In GitHub **Settings → Pages**, ensure **Deploy from a branch** is set to `main` / `/ (root)`. Your site goes live at `https://rohitl30.github.io`.

### Option 2: Netlify Drop (Fastest — 30 Seconds)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the `rohit-portfolio` folder onto the page to get a live HTTPS URL immediately.

### Option 3: Vercel
1. Run `npx vercel` inside `rohit-portfolio` (or import the GitHub repo at [vercel.com/new](https://vercel.com/new)).
