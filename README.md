# NEXUS — Human / AI Evolution Landing Page

A premium, cyberpunk-styled landing page built with plain HTML, CSS, and vanilla JavaScript.

## Run it
Just open `index.html` in any modern browser — no build step, no dependencies to install.
(GSAP and AOS are loaded from a CDN for scroll-reveal animation; the page still works without
internet access, it just skips those extra reveal effects.)

## Structure
```
index.html
css/style.css
js/script.js
assets/images/       (placeholder folder for any images you want to add)
assets/ambient.mp3   (optional — add your own ambient loop; the audio toggle in the navbar
                       looks for this file and fails silently if it isn't present)
```

## Notes
- The cyborg hero illustration is a hand-built inline SVG (no external image assets required).
- All animations (particles, custom cursor, tilt cards, counters, progress rings, testimonial
  slider, typing effect, loading screen, scroll progress bar) are hand-rolled in `js/script.js`.
- Reduced-motion preference is respected throughout.
- To enable the ambient audio toggle, drop an MP3 named `ambient.mp3` into the `assets/` folder.
