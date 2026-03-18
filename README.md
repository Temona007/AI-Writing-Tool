# AI Writing Tool — MVP

A minimal, functional AI writing assistant with a modern web interface. Uses demo/simulated AI responses (no API required).

## Features

- **Improve** — Enhance clarity and flow
- **Expand** — Add depth to your text
- **Shorten** — Condense while keeping key points
- **Summarize** — Extract main ideas
- **Rewrite** — Rephrase with alternative wording

## Quick Start

Open `index.html` in a browser:

```bash
open index.html
```

Or serve locally:

```bash
npx serve .
# or: python -m http.server 8000
```

## Tech Stack

- HTML5
- CSS3 (custom properties, animations, mobile-first)
- Vanilla JavaScript (no frameworks)

## Design

- Dark theme with indigo accents
- Responsive, mobile-friendly layout
- Smooth animations and transitions
- Touch-friendly controls (44px min targets)

## Demo Mode

All AI responses are simulated. Replace `simulateAIResponse()` in `app.js` with your API call when integrating a real AI backend.
