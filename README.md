# AIVI Intelligence homepage

The site ships as static HTML, CSS, JavaScript and local assets. To preview it, run `python3 -m http.server 8080` from the directory containing `index.html` and open [localhost](http://localhost:8080/). There is no build step.

## Office tour

Scroll through the four departments, select a room directly or use the tour controls. The theme switch changes the entire page, including the sky, trees and indoor lighting. Pause animation with the round control. Reduced motion preferences are respected.

## Interactive films

The Demos section includes two 18-second silent motion graphics walkthroughs with sample data. Select a step, play or pause, or drag the timeline. Campus OS includes English and Hindi versions of its interview. Playback pauses when the film goes out of view.

- `index.html`, `site.css` and `brand.css` contain the page copy, layout and visual design.
- `scene.js`, `atmosphere.js`, `cast.js` and `rooms.js` draw and animate the office. `theme.js` manages the colour scheme.
- `examples.js` controls the player. `film.js` draws the graphics for offline rendering and provides a canvas fallback in browsers without H.264 support.
- `assets/` contains the web fonts, illustrations, logos, video posters and MP4 files. The Built in Bharat day and night illustrations combine architectural elements from New Delhi and Gorakhpur in an imagined cityscape.

## Optional film rendering

The rendered videos are included. To change them, edit `film.js`. Install Node.js, FFmpeg with libx264, and the Inter and Noto Sans Devanagari fonts. Run the following from the repository root to regenerate the three videos and two posters.

```sh
npm install --no-save @napi-rs/canvas
node scripts/render-films.cjs
```
