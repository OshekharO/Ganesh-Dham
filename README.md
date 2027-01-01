# 🐘 Shri Ganesh Dham — ganpat.tech 🕉️

A peaceful digital sanctuary for devotees of Lord Ganesha. Daily mantras, sacred
stotras, the 108 names, auspicious panchang timings, live temple darshan and an
interactive virtual puja — all in one place. 🙏

Live site: [https://ganpat.tech/](https://ganpat.tech/) 🌐

## ✨ Features

- 📌 Sticky header with primary navigation and mobile menu
- 🌸 Hero section with animated marigold particles
- 📅 Daily Panchang (Tithi, Nakshatra, Rahu Kaal, Sunrise/Sunset) with API + fallback
- 📿 Mantra of the Day with chant playback (Web Audio) and 108x Jaap counter
- 📜 Sacred texts & stotras modal
- 🔠 108 Names of Lord Ganesha with search
- 🏛️ Ashtavinayak & famous temples list
- 🕉️ Symbolism & mythology breakdown
- 🪔 Interactive virtual puja altar (diya, flower, durva, modak, bell)
- 👁️ Virtual darshan links
- 📖 Stories & teachings
- 📲 Newsletter / WhatsApp alerts opt-in
- 🌐 English / हिन्दी language toggle
- 🔍 SEO: meta tags, Open Graph, Twitter Card, JSON-LD, sitemap, robots.txt
- 🎨 Favicon (Om symbol)

## 🛠️ Tech Stack

- 🌐 Plain HTML5, CSS (Tailwind via CDN), vanilla JavaScript
- 🎵 Web Audio API for synthesized chant/bell sounds
- 📦 Static JSON datasets (no backend required)
- ☁️ Cloudflare Pages hosting

## 📂 Project Structure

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

## 🚀 Local Setup

To run Shri Ganesh Dham locally on your development machine, follow these steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/Ganesh-Dham.git
   cd Ganesh-Dham
   ```

2. **Serve the static files:**
   Because this is a static web application requiring no build step or package dependencies, you can launch a local HTTP server using any of the following methods:

   - **Python 3:**
     ```bash
     python3 -m http.server 8000
     ```
   - **Node.js (`npx serve`):**
     ```bash
     npx serve
     ```
   - **VS Code Live Server:**
     Open the project workspace in Visual Studio Code and launch the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension.

3. **Open in your browser:**
   Open `http://localhost:8000` (or the local URL provided by your server) to interact with the web application.

## ☁️ Deploy to Cloudflare Pages

1. Push this folder to a Git repository (or upload directly).
2. In Cloudflare Pages: Create project → Connect to Git.
3. Build settings:
   - Framework preset: None
   - Build command: (empty)
   - Build output directory: /
4. Add custom domain `ganpat.tech`.
5. (Optional) Set up `_headers` is already included for caching/security.

No build step or Node dependencies required.

## 💖 Credits

Developed with devotion by Saksham Shekher — https://netverse.eu.org/ 🙏
