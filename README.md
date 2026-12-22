# Village Market: landing page

Bold & colorful direction (Clash Display + Satoshi). Single `index.html`, no build step.

## Config (bottom of `index.html`)
- `VM_WHATSAPP_NUMBER`: digits-only E.164 without `+` (currently `66655841131` → `https://wa.me/66655841131`)
- `VIDEO_URL`: YouTube embed URL or `video/brand.mp4` (empty = poster)

Fonts: Fontshare (free for commercial use). Photos: Unsplash placeholders; replace with real market photos.

## Deploy
    gh repo create village-market --public --source=. --push
    gh api -X POST repos/{owner}/village-market/pages -f "source[branch]=main" -f "source[path]=/"
