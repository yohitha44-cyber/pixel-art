# Pixel → Text — Image to ASCII Converter

A simple, responsive image-to-text web app made with HTML, CSS, and vanilla JavaScript. It is designed to run in Visual Studio Code and deploy to GitHub Pages.

## Features
- Upload or drag and drop an image
- ASCII characters, binary (0/1), and Unicode block styles
- Adjustable output width / detail
- Brightness inversion
- Optional original-image colors for ASCII and block modes
- Full-screen result page with horizontal/vertical scrolling
- Download generated artwork as a `.txt` file
- Image processing happens locally in the browser

## Run locally
1. Extract the ZIP.
2. Open the `ascii-art-studio` folder in Visual Studio Code.
3. Open `index.html` in a browser, or use the **Live Server** extension and choose **Open with Live Server**.

No build tools or dependencies are required. Google Fonts are optional; the app uses fallback fonts if offline.

## Deploy to GitHub Pages
1. Create a new GitHub repository.
2. Upload the contents of this folder to the repository root (make sure `index.html` is at the root).
3. Open **Settings → Pages** in the repository.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site. Open the URL shown in the Pages settings.

## Project files
- `index.html` — upload and settings page
- `result.html` — full-size artwork page
- `style.css` — layout and responsive styling
- `app.js` — upload, settings, and navigation logic
- `result.js` — image-to-text conversion and text download

## Notes
The selected image is passed to the result page using `sessionStorage`, so generate and view the artwork in the same browser tab. Very large images may exceed browser session storage limits; try resizing them if that happens.
