# Sewing Measurement Converter

A beginner-friendly static website for keeping several sewing pattern conversions visible at once.

## What It Does

- Converts inches or yards to centimeters, and centimeters to inches.
- Uses three one-tap conversion buttons instead of a dropdown.
- Shows 10 scratchpad rows so multiple measurements can stay on screen.
- Recalculates automatically while typing.
- Remembers the selected unit and typed values with localStorage.
- Includes a Clear All button.

## Files

```text
sewing-measurement-converter/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Test Locally

Open `index.html` in a web browser.

You can also run a simple local server from inside this folder:

```bash
cd /Users/calvinbulthuis/Documents/Codex/sewing-measurement-converter
python3 -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

## GitHub Pages

Upload this folder to GitHub:

```text
/Users/calvinbulthuis/Documents/Codex/sewing-measurement-converter
```

The `index.html` file is at the top level, and all links use relative paths, so it is ready for a GitHub Pages project URL.
