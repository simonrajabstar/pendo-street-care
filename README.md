
# Pendo Street Care Community Foundation

Pendo Street Care Community Foundation supports vulnerable children and young people on the Kenya coast. *Pendo* means love. We work in partnership with Pendo Finland.

Website: https://simonrajabstar.github.io/pendo-street-care/

Contact: [your email address] · WhatsApp [your number]

This repository holds the code for our website. Anyone is welcome to look at how it is built, for example to compare it with their own project.

---

## For developers

It's plain HTML, CSS and a bit of JavaScript. There's nothing to build or install.

### Running it on your computer

Open `index.html` in your browser. Or, to see it the way a visitor would, run this in the folder and go to http://localhost:8000:

    python -m http.server 8000

On Windows, use `py` if `python` doesn't work.

### What's in the folder

    index.html, about.html, ...   one file for each page
    style.css                     the styling
    script.js                     menu, language and dark mode switches, contact form
    assets/                       logo and photos
    tools/optimize-photos.py      makes photos smaller and removes location data

### Adding photos

1. Install the helper once: `pip install pillow`.
2. Put the original photos in a folder called `originals/`. It is never committed.
3. Run `python tools/optimize-photos.py`.
4. Add the photo to the page and write a proper description for the alt text.

Only use photos of children if a parent or guardian has given written permission.

### Swahili and English

Each text has its English and Swahili side by side in `data-en` and `data-sw`. If there's no `data-sw`, the text stays in English.

### Publishing

The site is published with GitHub Pages from the `main` branch, root folder. If we move to our own domain, change the link in `404.html` from `/pendo-street-care/` back to `/`.