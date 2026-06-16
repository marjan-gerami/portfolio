# Marjan Gerami — Portfolio

Personal portfolio website. Static HTML/CSS/JS — no build step required.

## Structure

```
index.html        Landing page (hero, about, work, experience, contact)
medical.html      Medical App case study
telecom.html      Telecom App case study
css/style.css     All styles (edit CSS variables at the top to change colors/fonts)
js/main.js        Nav, scroll fade-in, lightbox
assets/           Images and GIFs (originals kept in original folders)
```

## Editing

- **Colors/fonts**: open `css/style.css` and edit the `:root { }` variables at the top.
- **Contact email**: search for `mrs.marjan.gerami@email.com` in all three HTML files and replace with your real address.
- **Text content**: edit directly in the HTML files — no template engine, just plain HTML.

## Local preview

Open `index.html` directly in any browser (Chrome, Edge, Firefox). No server needed.

## Deploying to GitHub Pages

1. Push all files to a GitHub repo (e.g. `portfolio`).
2. Go to **Settings → Pages → Branch: main / folder: / (root)** → Save.
3. Your site will be live at `https://<username>.github.io/portfolio/` within a minute.

## Re-deploying after edits

Edit the file locally → commit → push. GitHub Pages rebuilds automatically.
