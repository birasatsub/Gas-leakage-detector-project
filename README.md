# Team 3 — Gas Leakage Detection System Presentation

A 16:9 browser-based presentation for the NextGen STEM / REVA × NIST Team 3 MQ-6 gas leakage detector project.

## Run
1. Download or clone this folder.
2. Open `index.html` in a modern browser.
3. Use the on-screen controls or keyboard shortcuts.

The presentation works without a build step or JavaScript dependencies. Google Fonts are optional; a system sans-serif fallback is provided.

## Controls
- Right Arrow / Down Arrow / Space: next slide
- Left Arrow / Up Arrow: previous slide
- Home / End: first / last slide
- O: slide overview
- N: presenter notes
- Escape: close overlays
- Full screen: use the on-screen button

## Before presenting
- Verify the pin map against the team's final circuit.
- Replace the example threshold values with the values measured from your own sensor.
- Add actual test results to slide 9. Do not invent results.
- Add photographs of the real prototype and wiring if available.
- Confirm whether the optional LCD and relay are part of the final build.

## Safety and accuracy
This is an educational project presentation, not a certified gas safety device. Do not test with an open flame or a real LPG leak. Keep the model low-voltage and do not connect mains wiring. A fan must not be powered directly from an Arduino I/O pin; use an appropriate switching/driver arrangement and separate fan supply.
