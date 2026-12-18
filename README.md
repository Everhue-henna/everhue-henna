# EverHues Henna 🌿 — Charity Fest 2026 website

A React + Vite site for the Icanio Technologies Charity Fest 2026 henna stall.

## Folder map

| Price / section                 | Put the photos in          |
|---------------------------------|----------------------------|
| Finger Designs ₹39 / ₹79        | `raw-images/finger/`       |
| Tattoo & Minimal ₹49            | `raw-images/tattoo/`       |
| Simple Designs ₹75              | `raw-images/simple-75/`    |
| Little Elegant ₹99              | `raw-images/elegant-99/`   |
| Graceful ₹119                   | `raw-images/design-119/`   |
| Rich ₹149                       | `raw-images/design-149/`   |
| Royal ₹199                      | `raw-images/design-199/`   |
| Bridal Design ₹3499             | `raw-images/bridal/`       |
| Customisation (as per design)   | `raw-images/custom/`       |

## Optional — your own picture beside a section
Each section page has a cartoon on the left and right. To use your own picture instead,
put a PNG (transparent background looks best) in `raw-images/side/` named
`<section>-left.png` and/or `<section>-right.png`, e.g. `tattoo-left.png`, `tattoo-right.png`.
Section names: finger, tattoo, simple, elegant, graceful, rich, royal, bridal, custom.
Then run `npm run images`. Use only pictures you have the right to use.

## Step 1 — Download photos from Google Drive
In Drive, right-click each folder → **Download** (it comes as a zip). Unzip it and copy the
photos into the matching `raw-images/<folder>/` shown above.

## Step 2 — Install and compress the photos
```
npm install
npm run images
```
This shrinks the phone photos to fast WebP files in `src/assets/gallery/`.
The site picks them up automatically, so you don't need to change any code.

## Step 3 — Preview locally
```
npm run dev
```
Open http://localhost:5173

## Step 4 — Edit stall details
Open `src/data.js` and fill `date`, `venue`, `timing`, `phone`, `instagram`.
You can change prices and text in the same file.

## Step 5 — Deploy to Vercel
Push to GitHub, then import the repo in Vercel. Use:
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

`raw-images/` is git-ignored, so only the small compressed images are uploaded.
