# ✈️ Airborne – Weather & Aviation Meteorology

A beautiful, responsive weather and aviation meteorology app with METAR, TAF, and pilot limitations checker.

## Features

### 🌤️ Weather App
- Global city weather search
- Current conditions: temperature, humidity, wind speed
- 5-day forecast
- Beautiful gradient UI with sky ambience

### 🛩️ AVMET (Aviation Meteorology)
- METAR and TAF data via Aviation Weather API
- Flight category badges (VFR/MVFR/IFR/LIFR)
- Real-time ceiling visualization
- Pilot limitations checker (compare your minimums against forecast)
- Australia-focused with international airport coverage

## Deployment to Cloudflare

### Prerequisites
- Node.js 16+
- Wrangler CLI: `npm install -g wrangler`
- Cloudflare account

### Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:8787`

### Deploy to Cloudflare Workers

1. **Link your account:**
   ```bash
   wrangler login
   ```

2. **Deploy:**
   ```bash
   npm run deploy
   ```

3. **Set custom domain** (in Cloudflare dashboard):
   - Go to Workers & Pages → projects → airborne-project
   - Custom domain → add `airborneproject.com`

## File Structure

```
├── public/
│   ├── index.html          # Landing page
│   ├── weather.html        # Weather app
│   └── avmet.html          # Aviation meteorology app
├── src/
│   └── index.js            # Cloudflare Worker (API proxy + static serving)
├── wrangler.toml           # Cloudflare config
├── package.json
└── README.md
```

## API Endpoints (Proxied)

- `/api/metar?ids=YSSY` – METAR data
- `/api/taf?ids=YSSY` – TAF data
- `/api/geo?name=London` – Geocoding
- `/api/forecast?latitude=...&longitude=...` – Weather forecast

## Airports Supported

**Australia:**
- YSSY (Sydney)
- YMML (Melbourne)
- YBBN (Brisbane)
- YPER (Perth)
- YADL (Adelaide)

**International:**
- EGLL (London)
- KJFK (New York)
- RJTT (Tokyo)
- LFPG (Paris)

## Technologies

- HTML5, CSS3, JavaScript (vanilla)
- Cloudflare Workers (serverless proxy)
- Open-Meteo API (weather data)
- Aviation Weather API (METAR/TAF)
- Zero dependencies

## License

MIT
