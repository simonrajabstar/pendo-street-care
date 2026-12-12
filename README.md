# Pendo Street Care Community Foundation

Website for the Pendo Street Care Community Foundation, Kenya coast.
Plain HTML, CSS and a little JavaScript. No build step.

## Run it locally

Open `index.html` in a browser, or serve the folder:

    python -m http.server 8000

then go to http://localhost:8000.

## Layout

    index.html, about.html, programs.html, ...   one file per page
    style.css                                    all styling
    script.js                                    language toggle, menu, photo loading, contact form
    assets/                                      logo and photos
    tools/optimize-photos.py                     shrinks photos and removes location data

## Adding photos

1. Copy the originals into `originals/` (not committed).
2. Run `python tools/optimize-photos.py`.
3. Reference the file from the page and write real alt text.

## Language

English and Swahili text sit side by side in `data-en` and `data-sw` attributes.
Anything without `data-sw` stays in English.

## Publishing

GitHub Pages: Settings > Pages > deploy from the `main` branch, root folder.
