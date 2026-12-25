# Minecraft Items Explorer

A small frontend experiment that retrieves Minecraft item information from an external API and displays a randomly selected item.

## Features

- Fetches item data from the Minecraft API.
- Displays item information in the browser.
- Selects another item periodically.

## Built With

- HTML5
- CSS3
- JavaScript Fetch API

## Data Source

The application consumes the public endpoint:

`https://minecraft-api.vercel.app/api/items`

This repository is an API consumer; it does not implement or host its own API.

## Getting Started

```bash
git clone https://github.com/hsnaregia/minecraft-items-api.git
cd minecraft-items-api
```

Open the main HTML file in a browser. An internet connection is required to retrieve remote item data.

## Project Status

A small API-consumption practice project. Production-ready improvements would include loading and error states, response validation, request cancellation, and cleanup of scheduled updates when the page is no longer active.
