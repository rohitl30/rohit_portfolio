# Rohit Luniya — Interactive Portfolio

**Live Site:** [https://rohitl30.github.io/rohit_portfolio/](https://rohitl30.github.io/rohit_portfolio/)  
**Status:** Open for **Summer 2027 Internships** (Data Engineering, AI Systems & Analytics)

A minimal, light-mode, zero-build portfolio showcasing all repositories from [github.com/rohitl30](https://github.com/rohitl30) with category filters, keyword search, interactive case-study modals, and a `⌘K` / `Ctrl+K` quick-navigation palette.

## Quick Customization (`data.js`)

Open **`data.js`** in any editor (VS Code, Notepad, or GitHub's web editor) to update:
- **Profile & Contact**: `email`, `location`, `headline`, `bio`, `resumeUrl` (place your PDF in `assets/resume.pdf` and set `resumeUrl: "assets/resume.pdf"`).
- **Education & Experience**: Replace the `EDIT:` fields with your university, degree, GPA, and past roles from your LinkedIn/resume.
- **Projects**: Add, edit, or reorder entries in `projects`.
- **Colors / Theme**: Adjust CSS variables at the top of `styles.css` (`:root`).

## Preview Locally (Command Prompt)

```bat
cd C:\Users\rohit\.gemini\antigravity\scratch\rohit-portfolio
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Push Updates to Live Site (`rohit_portfolio`)

```bat
git add .
git commit -m "Update portfolio details"
git push origin main
```

GitHub Pages automatically updates `https://rohitl30.github.io/rohit_portfolio/` within ~1 minute.
