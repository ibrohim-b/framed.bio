# Interactive Object-Frame Portfolio

A zero-build, responsive personal website template featuring an interactive photo with clickable OpenCV-style bounding boxes, smooth zoom-to-object inspection, and a seamless studio backdrop that adapts from mobile to ultrawide desktop screens.

> **By [Ibrohim Bahritidinov](https://ibrohim.work)** (`ibrohim.work`)

## Features

- **Interactive OpenCV Bounding Boxes** — Clickable regions (`Awards`, `Certificates`, `Education`, `About me`, `Projects`) anchored in percentage coordinates so they stay aligned at every viewport size.
- **Smooth Zoom & Focus** — Selecting a box or bottom-nav pill zooms cleanly onto that object while opening the details panel.
- **Responsive Layout**
  - **Desktop (`>= 768px`)**: Seamlessly extends the studio background to fill widescreen monitors without cropping the main scene, and opens a side drawer.
  - **Mobile (`< 768px`)**: Shrinks the photo to fit the viewport with a single-row bottom nav and a swipe-to-dismiss bottom sheet.
- **Deep Linking & Keyboard Shortcuts** — Supports URL hashes (`#projects`, `#about`, etc.), number keys `1`–`5`, `←`/`→` arrows, and `Esc` to close.
- **Zero Build Step** — Pure HTML, CSS, and vanilla JavaScript. Host anywhere (GitHub Pages, Cloudflare Pages, Vercel, Netlify).

## Quick Start

1. **Run locally**
   ```bash
   python3 -m http.server 8000
   ```
   Open `http://localhost:8000`.

2. **Customize your content**
   Edit [`data.js`](data.js) to update `profile` (name, domain, social links) and the `boxes` entries.

3. **Use your own photo (optional)**
   - Replace `assets/scene.png` with your own image (a clean studio/solid-edge background works best for seamless desktop side-extension).
   - Update `width` / `height` in [`index.html`](index.html) and the `aspect-ratio` values in `.photo-frame` inside [`styles.css`](styles.css).
   - Adjust the percentage `coords` (`left`, `top`, `width`, `height`) for each region in [`data.js`](data.js).

## Credits

Created by **Ibrohim Bahritidinov** — [ibrohim.work](https://ibrohim.work)
