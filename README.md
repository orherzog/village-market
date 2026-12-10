# Village Market: landing page (4 design directions)

- `/` version picker
- `/1-minimal/` Minimal, upscale (Zodiak + Switzer)
- `/2-boho/` Tropical boho (Gambetta + General Sans)
- `/3-modern/` Clean modern (Satoshi)
- `/4-bold/` Bold & colorful (Clash Display + Satoshi)

Pick one, then make it the homepage: `cp 2-boho/index.html index.html` and delete the other folders.

## Config (bottom of each index.html)
- `WHATSAPP_URL`: WhatsApp Business short link (Business app > Tools > Short link)
- `VIDEO_URL`: YouTube embed URL or `video/brand.mp4` (empty = poster)

Fonts: Fontshare (free for commercial use). Photos: Unsplash placeholders; replace with real market photos.

## Deploy
    gh repo create village-market --public --source=. --push
    gh api -X POST repos/{owner}/village-market/pages -f "source[branch]=main" -f "source[path]=/"
