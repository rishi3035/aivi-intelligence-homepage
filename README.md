# AIVI Intelligence homepage

A static homepage with an interactive four-room office, Hack My Website and AIVI Campus OS product sections, and company links. All illustrations, logos and fonts are local. No build step, service keys, dashboards or video players are required.

## Run locally

From the repository root, run `python3 -m http.server 8080` and open http://localhost:8080/. To deploy, serve this directory as static files with `index.html` as the entry point.

## Navigation

Scroll, swipe vertically or use the arrow keys to visit Cybersecurity, Campus OS, Sales and Development. The next step opens the product sections. Room links, the Product menu and the footer take visitors directly to each destination. The animation respects reduced motion and includes a pause control and a keyboard-accessible transcript.

## Editing

- `index.html` contains the navigation, product copy, footer and accessibility labels.
- `site.css` contains the typography, responsive layouts and controls.
- `scene.js` handles scrolling, the camera, navigation and dialogue timing.
- `rooms.js` contains the department scripts, office activity and presentation boards.
- `cast.js` draws the animated characters on Canvas.
- `assets/` contains the artwork, logos, Inter fonts and font licence.

Office conversations and on-screen figures are illustrative. The product buttons link to the AIVI website.
