# Profil Xiobaii

A personal portfolio website for **Xiobaii**, a Web3 builder and content creator. It showcases crypto tools, Telegram bots, video tooling, and animated story channels on YouTube, TikTok, and Facebook.

Built with plain HTML, CSS, and JavaScript. No build step required.

## Features

- **Full-page scroll layout** with one section per screen: Home, Skills, About, Channels, Contact
- **Scroll animations** powered by GSAP and ScrollTrigger, with a progress bar and side dot navigation
- **Floating pill navbar** that stays fixed while scrolling and highlights the active section
- **Mobile menu** with a "rising sun" reveal animation
- **Bilingual interface** with an Indonesian / English toggle (globe icon). The chosen language is remembered between visits
- **Illustrated hero section** with floating window cards, built entirely from HTML and CSS
- **Landscape footer** with layered hills, animated flying birds, and quick contact buttons for Telegram and WhatsApp
- **Responsive design** for desktop, tablet, and mobile
- Respects `prefers-reduced-motion`

## Tech Stack

| Area | Tools |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (custom properties, grid, flexbox) |
| Animation | [GSAP 3](https://gsap.com/) + ScrollTrigger (loaded from CDN) |
| Fonts | Montserrat, Inter (Google Fonts) |
| Icons | Inline SVG |

## Project Structure

```
Profil-Xiobaii/
├── index.html        # Page markup and scripts
├── css/
│   └── style.css     # All styles
├── assets/           # Images and GIFs (profile, channel thumbnails)
└── README.md
```

## Getting Started

Clone the repository:

```bash
git clone https://github.com/Xiobaisme/Profil-Xiobaii.git
cd Profil-Xiobaii
```

Then open `index.html` in your browser, or serve it locally with any static server. For example, with the **Live Server** extension in VS Code, or:

```bash
npx serve .
```

## Customization

- **Text and links:** edit `index.html` directly.
- **Colors and fonts:** change the CSS variables at the top of `css/style.css` (`--red`, `--dark`, `--soft`, and so on).
- **Animation speed:** adjust `DURASI`, `JEDA`, `MULAI`, and `JARAK` in the GSAP script near the bottom of `index.html`.
- **English translations:** update the `EN` dictionary in the language script. Each key must match the Indonesian text in the HTML exactly.

## Deployment

The site is fully static, so it works on any static host. To publish with GitHub Pages:

1. Go to **Settings → Pages**.
2. Set the source to the `main` branch and the `/ (root)` folder.
3. Save. The site will be available at `https://xiobaisme.github.io/Profil-Xiobaii/`.

## Channels

- **Pukul 03:** horror and mystery animated stories on [YouTube](https://www.youtube.com/@Pukul03ID)
- **Vyrox Avenue:** creative videos on [YouTube](https://www.youtube.com/@vyroxavenue)
- **xiobaii_:** short videos on [TikTok](https://www.tiktok.com/@xiobaii_)
- **Drama:** drama stories on [Facebook](https://www.facebook.com/profile.php?id=100026160495058)

## Contact

- Telegram: [@Xiobaiishikii](https://t.me/Xiobaiishikii)
- X: [@xiobai06](https://x.com/xiobai06)
- GitHub: [Xiobaisme](https://github.com/Xiobaisme)

## Credits

Designed and built by Xiobaii, with development assistance from Claude (Anthropic).