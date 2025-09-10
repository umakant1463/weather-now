# Weather Now

A fast, minimal React app (Vite + Tailwind CSS) to search any city and view its current weather using the Open-Meteo APIs.

## Features
- Search any city and fetch current weather
- °C/°F toggle
- Weather description with emoji
- Wind speed and direction
- Last updated time
- "Use My Location" via browser geolocation
- Error handling for city not found and network issues
- Responsive UI built with Tailwind CSS
- Remembers last searched city in `localStorage`

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start the dev server:
```bash
npm run dev
```

3. Open the URL Vite prints (usually `http://localhost:5173`).

No API keys are required. Data provided by Open-Meteo.

## Tech
- Vite
- React
- Tailwind CSS
- Open-Meteo Geocoding API
- Open-Meteo Weather API

