# Pocket Ledger

A small expense tracker made with HTML, CSS, and JavaScript. Add an expense, choose a category and date, and see your total spending and most-used category. Entries are saved in your browser with `localStorage`.

## Run it

1. Download or clone this project.
2. Open `index.html` in a modern browser.
3. Add an expense using the form. Use the category menu to filter your history.

No build tools or packages are required. Currency is currently shown in US dollars.

## Upload to GitHub

1. Sign in to [GitHub](https://github.com/) and create a new repository named `pocket-ledger`.
2. Keep the new repository empty (skip adding a README, license, or `.gitignore`).
3. Open a terminal in this project folder and run:

   ```bash
   git init
   git add .
   git commit -m "Build Pocket Ledger expense tracker"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/pocket-ledger.git
   git push -u origin main
   ```

Replace `YOUR-USERNAME` with your GitHub username. You can also publish the site later with GitHub Pages.

## Files

- `index.html` — page structure
- `styles.css` — layout and visual styles
- `app.js` — expense form, totals, filters, and browser storage
