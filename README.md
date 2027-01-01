<div align="center">

# 🐘 Shri Ganesh Dham

### **[ganpat.tech](https://ganpat.tech/)**

*A peaceful digital sanctuary for devotees of Lord Ganesha.*

[![Live Demo](https://img.shields.io/badge/🌐_Live_Site-ganpat.tech-orange?style=for-the-badge&logo=globe)](https://ganpat.tech/)
[![Cloudflare Pages](https://img.shields.io/badge/Hosted_on-Cloudflare_Pages-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)

</div>

---

## 🌸 About The Project

**Shri Ganesh Dham** is a serene web application dedicated to Vighnaharta Lord Ganesha. It brings together sacred chants, daily astrological timings (Panchang), the 108 sacred names, temple darshan guides, and an immersive interactive virtual puja altar—crafted with devotion and modern web standards.

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| **🪔 Interactive Virtual Puja** | Perform virtual puja with interactive items: light a diya, offer flowers, durva grass, and modak, ring the temple bell, and experience synthesized chant/bell sounds via the Web Audio API. |
| **📅 Daily Panchang** | Real-time & calculated Tithi, Nakshatra, Rahu Kaal, Sunrise, and Sunset timings with robust API fallback. |
| **📿 Mantra of the Day & Jaap Counter** | Daily sacred mantras with chant playback and a built-in 108x Jaap meditation counter. |
| **📜 Sacred Texts & Stotras** | Collection of revered stotras, mantras, and a comprehensive glossary of symbolism and mythology. |
| **🔤 108 Names (Ashtottara Shatanamavali)** | Complete 108 names of Lord Ganesha with English and Sanskrit transliteration and instant search. |
| **🏛️ Ashtavinayak & Holy Temples** | Detailed guide to the eight revered Swayambhu Ganesha temples in Maharashtra and other famous shrines. |
| **🌐 Bilingual Support** | Seamless toggle between **English** and **हिन्दी** (Hindi). |
| **📱 Modern & Responsive UI** | Sticky navigation, hero section with animated marigold particles, and smooth mobile responsiveness. |
| **⚡ High Performance** | Lightweight static architecture with zero backend dependencies, blazing-fast Cloudflare Pages delivery, and PWA/SEO optimizations. |

---

## 🛠️ Tech Stack

- **Frontend:** Plain HTML5, CSS (Tailwind via CDN), Vanilla JavaScript (ES6+)
- **Audio:** Web Audio API (for synthesized temple bells and chants)
- **Data Layer:** Static JSON datasets (`mantras.json`, `names108.json`, `ashtavinayak.json`)
- **Hosting & Edge:** Cloudflare Pages (`_headers`, SEO optimization, sitemap.xml, robots.txt)

---

## 📁 Project Structure

```text
Ganesh-Dham/
├── index.html        # Main landing page & interactive UI
├── app.js            # Core application logic & Web Audio synthesizer
├── favicon.svg       # Sacred Om favicon
├── _headers          # Cloudflare Pages security & caching headers
├── robots.txt        # Search engine crawler directives
├── sitemap.xml       # XML Sitemap for SEO indexing
└── data/             # Sacred datasets
    ├── mantras.json  # Mantras & stotras repository
    ├── names108.json # 108 Names of Lord Ganesha
    └── ashtavinayak.json # Ashtavinayak temple details
```

---

## 🚀 Local Development Setup

Since this static web application fetches local JSON datasets via `fetch()`, running it directly from your file system (`file://`) may trigger CORS restrictions in modern browsers. It is recommended to use a lightweight local server.

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x, Node.js, or VS Code

### Running Locally

Choose one of the following methods to start a local development server:

#### Option 1: Python (Built-in)
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

#### Option 2: Node.js (`npx serve`)
```bash
npx serve
```
Then open the provided local URL in your browser.

#### Option 3: VS Code Live Server
1. Open the project folder in [Visual Studio Code](https://code.visualstudio.com/).
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and select **Open with Live Server**.

---

## ☁️ Deployment (Cloudflare Pages)

This project is optimized for effortless deployment on Cloudflare Pages:

1. Push this repository to GitHub or GitLab.
2. In the [Cloudflare Dashboard](https://dash.cloudflare.com/), navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository and configure build settings:
   - **Framework preset:** `None`
   - **Build command:** *(leave empty)*
   - **Build output directory:** `/`
4. Save and deploy! Bind your custom domain (`ganpat.tech`).

---

## 👤 Author & Credits

- **Developer:** [Saksham Shekher](https://netverse.eu.org/)
- **Repository:** [GitHub - OshekharO/Ganesh-Dham](https://github.com/OshekharO/Ganesh-Dham)

---

<div align="center">

### *॥ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ॥*
### *॥ निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥*

</div>
