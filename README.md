# Mine Blocks

Mine Blocks is a small Minecraft item browser that retrieves item data from the Minecraft API and displays a randomly selected item, refreshing the selection every seven seconds while the page is visible.

## Features

- Fetches item data from the Minecraft API
- Displays an item's name, image, and description
- Automatically selects another random item every seven seconds
- Avoids immediately repeating the previous item when alternatives exist
- Pauses automatic refresh while the browser tab is hidden
- Loading, empty-response, and network-error states
- Retry control with a guard against overlapping requests
- Safe text rendering for API-provided content
- Unit tests for item normalization and random selection

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript ES modules
- Node.js built-in test runner
- [Minecraft API](https://minecraft-api.vercel.app/)

## Getting Started

Requirements: Node.js 22 or later.

Run a local static server from the project root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Tests

Run the pure item utility tests:

```bash
node --test
```

The tests cover malformed API payloads, display fallback values, random selection, and avoiding consecutive repeats. They do not call the external API.

## API

The project consumes the public endpoint:

```text
https://minecraft-api.vercel.app/api/items
```

This repository is an API client, not an API server. An internet connection and availability of the external service are required.

## Project Structure

```text
minecraft-items-api/
├── assets/
│   └── fonts/
├── src/
│   ├── background.png
│   └── logo.png
├── tests/
│   └── item-utils.test.mjs
├── index.html
├── item-utils.mjs
├── package.json
└── script.js
```

## Continuous Integration

GitHub Actions checks JavaScript module syntax and runs the item utility tests on pull requests and pushes to `main`. External API availability and image-host availability still need a live network check.
