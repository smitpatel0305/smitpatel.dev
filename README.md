# Smit Patel — Data Engineering & Analytics

Personal portfolio: [smitpatel.dev](https://smitpatel.dev)

This is a static website hosted on GitHub Pages. No build step or package installation is required.

## Editing in VS Code

1. Open the cloned repository in VS Code.
2. Run `git pull origin main` in the terminal to get the latest version.
3. Edit the relevant file:
   - `index.html`: homepage, projects, experience, education, skills, and contact.
   - `journey.css`: homepage layout, color theme, and responsive styling.
   - `portfolio-dark.css`: reporting case study styling.
   - `styles.css`: shared base styles.
   - `lab.js`: prepared interactive answers, typing behavior, and quick navigation.
   - `journey.js`: fictional sample-data demonstration and email-draft form.
   - `reporting.html`: reporting automation experience summary.
   - `Smit_Patel_Resume.pdf`: downloadable résumé.
4. Open `index.html` in a browser to preview.
5. Save, commit, and push:

```powershell
git add .
git commit -m "Update portfolio"
git push origin main
```

GitHub Pages publishes the main branch. Keep the `CNAME` file unchanged so the custom domain remains connected.

## Interactive sections

The AI Lab uses prepared answers stored in the source; no live AI service is connected. The retail demo uses fictional sample records and computes its results locally. The contact form opens a pre-filled email draft; it does not collect or store messages.
