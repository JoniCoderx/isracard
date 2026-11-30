# The 3D Line Designer (test21)

- `engine.js`: the studio, the diamonds (each stone ray-traced against its own facets, with dispersion), the metals, the
  bracelet laid out to the wrist, the wrist try-on, adaptive quality. The site copy lives in `public/d21/engine.js`.
- `ui.js`, `ui.css`: shared helpers and look. `designer.html`: the standalone demo page (published as a claude.ai artifact,
  with `engine.js`, `ui.js`, `ui.css` and the wrist photographs beside it under `wrist/`).
- `gen21.py`: generates the site section from the demo: `python3 gen21.py <folder with engine.js, ui.css and designer/index.html> lumera/site`
  writes `src/t21/design21.css`, `src/t21/section21.html` and `public/d21/design21.js`; then copy `engine.js` and `ui.js` to `public/d21/`.
