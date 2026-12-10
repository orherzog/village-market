# Village Market: landing page (3 design versions)

- `/` version picker
- `/a/` Signage (color blocks)
- `/b/` Retro poster
- `/c/` Photo-first

Pick one, then make it the homepage:  `cp a/index.html index.html` (or b/c) and delete the other folders.

## Config (bottom of each index.html)
- `WHATSAPP_URL`: WhatsApp Business short link (Business app > Tools > Short link)
- `VIDEO_URL`: YouTube embed URL or `video/brand.mp4` (empty = "coming soon")

Photos are Unsplash placeholders; swap for real market photos when available.

## Deploy
    gh repo create village-market --public --source=. --push
    gh api -X POST repos/{owner}/village-market/pages -f "source[branch]=main" -f "source[path]=/"
