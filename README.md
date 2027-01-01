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

## Local Setup & Development

Since this is a static website powered by HTML, CSS, JavaScript, and local JSON datasets, no complex build system or Node.js package installation is required. However, because the app fetches local JSON files (`data/*.json`), running it via a local static HTTP server is recommended to avoid CORS restrictions when opening files directly via the `file://` protocol.

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- Any local static file server (e.g., Python, Node.js `serve`, or VS Code Live Server)

### Quick Start Steps

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/Ganesh-Dham.git
   cd Ganesh-Dham
   ```

2. **Run a local development server:**
   
   Choose one of the following methods depending on your preferred tool:

   - **Using Python (Python 3):**
     ```bash
     python3 -m http.server 8000
     ```
   
   - **Using Node.js (`serve` package):**
     ```bash
     npx serve .
     ```

   - **Using PHP:**
     ```bash
     php -S localhost:8000
     ```

   - **Using VS Code:**
     Open the project folder in Visual Studio Code and use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension to view the site.

3. **Open in your browser:**
   Navigate to `http://localhost:8000` (or the port specified by your local server) to view and test the application.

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
