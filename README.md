# Mine Blocks

Mine Blocks is a small Minecraft item browser that retrieves item data from the Minecraft API and displays a randomly selected item, refreshing the selection every seven seconds.

## Features

- Fetches item data from the Minecraft API
- Displays an item's name, image, and description
- Automatically selects another random item every seven seconds
- Loading, empty-response, and network-error states
- Retry control with a guard against overlapping requests
- Avoids immediately showing the same random item twice
- Safe text rendering for API-provided content

## Tech Stack

- HTML
- CSS
- Vanilla JavaScript
- [Minecraft API](https://minecraft-api.vercel.app/)

## Getting Started

No package installation or build step is required.

Run a local static server from the project root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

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
├── index.html
├── script.js
└── style.css
```

## Continuous Integration

GitHub Actions runs `node --check script.js` on pull requests and pushes to `main`. This checks JavaScript syntax only; live API availability is external to this repository.
