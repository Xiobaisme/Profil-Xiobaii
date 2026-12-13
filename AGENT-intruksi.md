Update the website in this folder: image assets, navbar, footer, and scroll animations.
First read AGENT-intruksi.md, index.html, and the contents of the css folder.
Do not change the theme, colors, fonts, text, or links.

# 1. Add the assets
File names must match exactly, including uppercase and lowercase letters.

| File | Where it goes |
|---|---|
| assets/poto.jpg | Hero photo, replaces assets/foto.svg |
| assets/Tentang-saya.gif | About (Tentang) section, replaces the "X" letter box |
| assets/pukul03id.gif | Pukul 03 Channel card |
| assets/VyroxAvenue.gif | Vyrox Avenue Channel card |
| assets/xiobaii_.gif | TikTok Channel card |
| assets/drama.gif | Drama Channel card |

- Replace the text boxes in the Channel cards with images, 4:3 ratio, object-fit: cover.
- poto.jpg has a background, so display it in a rounded-corner frame on top of a red block, with object-fit: cover and without cropping the face.
- Give every image alt text. Images below the hero use loading="lazy".

# 2. Navbar: Daylit-style layout
- Full screen width, 64-80px tall, with a thin line at the bottom.
- "Xiobaii" logo on the left, menu (Beranda, Tentang, Cerita, Kontak) centered slightly to the right, "Hubungi saya" button on the right.
- Keep the current theme colors (white, light gray, red).
- Sticky on scroll, shrinking slightly and gaining a shadow.
- On mobile, the menu collapses into a hamburger button.

# 3. Footer: Cooldock style
- Light background at the top, fading smoothly into a misty hill landscape with birds, drawn in SVG.
- Four columns: brand (logo, short description, Telegram button, copyright), Menu, Channel, Social.
- A giant "Xiobaii" wordmark spanning the page width at the bottom of the footer, slightly transparent.
- Remove the old CTA box and replace it with the Telegram button in the footer.
- Move the "kontak" id to the footer.

# 4. Animations
- Hero: when the page opens, the text appears in sequence and the photo rises from the bottom. On scroll, the photo and the red block move at different speeds.
- Skills (Keahlian): cards can be dragged and thrown, bounce within their area, then return to their original positions. On mobile, the page must still scroll when a finger is touching a card.
- Channel: cards enter one after another on scroll, and the images zoom slowly inside their frames.
- Other sections: headings and paragraphs fade up once only.
- Footer: parallax hills, moving birds, and the "Xiobaii" wordmark rising slowly.

# Technical
- Use GSAP from a CDN (ScrollTrigger, Draggable, InertiaPlugin).
- Run smoothly on mobile, with no horizontal scrolling.
- Content stays visible if JavaScript or the CDN fails.
- Disable GSAP animations when prefers-reduced-motion is active.
- Update README.md to reflect the new assets.

# Rules
- Edit the files directly, then show only the changed parts along with their locations.
- If any asset file is missing or larger than 5 MB, let me know.