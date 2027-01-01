# Shri Ganesh Dham — ganpat.tech

A peaceful digital sanctuary for devotees of Lord Ganesha. Daily mantras, sacred
stotras, the 108 names, auspicious panchang timings, live temple darshan and an
interactive virtual puja — all in one place.

Live site: https://ganpat.tech/

## Features

- Sticky header with primary navigation and mobile menu
- Hero section with animated marigold particles
- Daily Panchang (Tithi, Nakshatra, Rahu Kaal, Sunrise/Sunset) with API + fallback
- Mantra of the Day with chant playback (Web Audio) and 108x Jaap counter
- Sacred texts & stotras modal
- 108 Names of Lord Ganesha with search
- Ashtavinayak & famous temples list
- Symbolism & mythology breakdown
- Interactive virtual puja altar (diya, flower, durva, modak, bell)
- Virtual darshan links
- Stories & teachings
- Newsletter / WhatsApp alerts opt-in
- English / हिन्दी language toggle
- SEO: meta tags, Open Graph, Twitter Card, JSON-LD, sitemap, robots.txt
- Favicon (Om symbol)

## Tech Stack

- Plain HTML5, CSS (Tailwind via CDN), vanilla JavaScript
- Web Audio API for synthesized chant/bell sounds
- Static JSON datasets (no backend required)
- Cloudflare Pages hosting

## Project Structure

```
index.html        Main page
app.js            Interactivity
favicon.svg       Favicon
_headers          Cloudflare Pages headers
robots.txt        Crawler rules
sitemap.xml       Sitemap
data/
  mantras.json
  names108.json
  ashtavinayak.json
```

## Local Setup

Since this is a static web application that fetches local JSON datasets (via `fetch()`), running it directly from the file system (`file://`) may cause CORS restrictions in modern browsers. It is recommended to use a local development server.

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x, Node.js, or VS Code (optional, for running a local server)

### Running Locally

You can use any static file server. Here are a few common options:

#### Option 1: Python (Built-in)
If you have Python installed:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

#### Option 2: Node.js (`npx serve`)
If you have Node.js installed:
```bash
npx serve
```
Then open the provided local URL (usually `http://localhost:3000`).

#### Option 3: VS Code Live Server Extension
1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and select **Open with Live Server**.

## Deploy to Cloudflare Pages

1. Push this folder to a Git repository (or upload directly).
2. In Cloudflare Pages: Create project → Connect to Git.
3. Build settings:
   - Framework preset: None
   - Build command: (empty)
   - Build output directory: /
4. Add custom domain `ganpat.tech`.
5. (Optional) Set up `_headers` is already included for caching/security.

No build step or Node dependencies required.

## Credits

Developed by Saksham Shekher — https://netverse.eu.org/
