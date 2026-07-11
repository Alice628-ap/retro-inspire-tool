# Retrospective Inspire Tool

A lightweight, zero-build web tool that helps agile team members organize their thoughts before a retrospective. It works like a short personality-style quiz: Round 1 finds your focus area, Round 2 lets you rate specific issues, and the summary gives you copy-ready talking points.

## Features

- **Round 1 — Category quiz** — 8 scenario questions classify you into one of five lenses:
  - People
  - Process
  - Project
  - Tools
  - Product
- **Round 2 — Issue rating** — Rate only the issues that matter to you (1–5 stars). Skip the rest; unrated items are excluded from the summary.
- **Copy-ready summary** — Issues sorted by severity, with optional notes and a suggested retro talking point.
- **EN / JA toggle** — Switch between English and Japanese. Language preference is saved in `localStorage`.
- **No backend, no build step** — Single HTML page with plain CSS and JavaScript.

## Quick Start

Open `index.html` directly in a browser:

```bash
open index.html
```

Or serve locally:

```bash
cd retrospective-inspire-tool
python3 -m http.server 8765
# Visit http://localhost:8765
```

## How It Works

```mermaid
flowchart TD
    welcome[Welcome] --> round1[Round1_Quiz]
    round1 --> result[CategoryResult]
    result --> round2[Round2_StarRatings]
    round2 --> summary[Summary_and_Copy]
    summary --> restart[StartOver]
    restart --> welcome
```

1. **Welcome** — Overview of the two-round flow.
2. **Round 1** — Answer 8 multiple-choice questions. Selecting an answer auto-advances to the next question.
3. **Category result** — See your primary focus (and secondary lens if scores are close).
4. **Round 2** — Rate 1–5 stars on issues that apply to you. Click the same star again to clear a rating. Add optional short notes.
5. **Summary** — Copy a formatted reflection into your retro board, doc, or chat.

## Project Structure

```
retrospective-inspire-tool/
├── index.html    # Page shell, styles, language toggle
├── app.js        # State machine, scoring, rendering
├── questions.js  # All content (EN + JA questions and UI strings)
└── README.md
```

## Customizing Content

Edit `questions.js` to change questions or add languages without touching app logic.

Content is organized under `LOCALES`:

```js
const LOCALES = {
  en: {
    ui: { ... },           // UI labels and messages
    ratingLabels: { ... }, // 1–5 star labels
    categories: { ... },   // Category names, descriptions, talking points
    round1: [ ... ],       // Round 1 questions and scoring options
    round2: {              // Round 2 questions per category
      people: [ ... ],
      process: [ ... ],
      // ...
    },
  },
  ja: { ... },
};
```

Round 1 options award points via a `scores` object:

```js
{ text: 'Our tools slow us down', scores: { tools: 3 } }
```

Round 2 questions use `text` and `placeholder`:

```js
{
  text: 'What tooling pain cost the team the most time?',
  placeholder: 'e.g. slow CI, flaky tests, manual deploy steps...',
}
```

## Scoring (Round 1)

- Each answer adds points to one or more categories.
- **Primary category** = highest total score.
- **Secondary category** is shown when the runner-up is within 2 points.
- Ties break alphabetically by category ID.

## Round 2 Rules

- Ratings are **1–5 stars** (no zero-star option).
- **Unrated = skipped** — not included in the summary, even if a note was typed.
- At least **one issue must be rated** to view the summary.
- Issues rated **3+** appear in the "Top priorities" section.

## Tech Stack

- HTML / CSS / JavaScript (vanilla)
- [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts
- No dependencies, no bundler

## Browser Support

Works in any modern browser with JavaScript enabled. Clipboard copy uses the [Clipboard API](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API); if it fails, copy the summary manually from the text box.
