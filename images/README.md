# Gallery Artwork Images (`./images/`)

Drop or overwrite your card artwork files here using the matching lowercase filename from `js/data.js` (recommended aspect ratio: `4:3`, e.g. `1200×900` JPG or WebP).

- Any item whose image file is not present here automatically falls back to the built-in painterly SVG preview—no broken image icons will appear.
- If you prefer `.png` or `.webp` for a specific artwork, update that item's `image` extension in `js/data.js`.
- After overwriting an existing image file and committing to GitHub Pages, bump `IMAGE_CACHE_VERSION` near the top of `js/data.js` (e.g., `"1"` → `"2"`) so browsers fetch the new image immediately.
