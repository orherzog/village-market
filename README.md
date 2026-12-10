# Village Market: landing page

Bold & colorful direction (Clash Display + Satoshi). Single `index.html`, no build step.

## Config (bottom of each index.html)
- `WHATSAPP_URL`: WhatsApp Business short link (Business app > Tools > Short link)
- `VIDEO_URL`: YouTube embed URL or `video/brand.mp4` (empty = poster)

Fonts: Fontshare (free for commercial use). Photos: Unsplash placeholders; replace with real market photos.

## Deploy
    gh repo create village-market --public --source=. --push
    gh api -X POST repos/{owner}/village-market/pages -f "source[branch]=main" -f "source[path]=/"
