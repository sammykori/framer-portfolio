# Webbed Global media

Drop screenshots and screen recordings here, then list them under `"media"` for the
`webbed-global` project in `src/data/portfolio.json`. The first item is the hero of the
featured block on /portfolio; all items appear in the gallery on /portfolio/fullstack/webbed-global.

```json
"media": [
    { "type": "video", "src": "/img/portfolio/webbed-global/dashboard.mp4", "poster": "/img/portfolio/webbed-global/dashboard.png", "alt": "Live campaign dashboard with entries arriving" },
    { "type": "image", "src": "/img/portfolio/webbed-global/microsite.png", "alt": "Branded promotion microsite with code entry form" }
]
```

- Recordings: MP4 (H.264). Compress screen recordings first, e.g.
  `ffmpeg -i in.mov -vf "scale='min(1280,iw)':-2,fps=30" -c:v libx264 -preset slow -crf 26 -pix_fmt yuv420p -movflags +faststart -an out.mp4`
    - Demos: shown with play controls and only downloaded when played, so length is fine.
    - Add `"playbackRate": 2` to play a recording at double speed (1.5 also works well).
    - Short clips: add `"loop": true` to autoplay muted on a loop like a GIF. Keep these under ~10 s and ~5 MB.
- Screenshots: PNG or JPG, 16:9, at least 1600px wide. Next.js resizes them.
- `alt` says what the viewer is looking at; recruiters using screen readers rely on it.
- Hide any real customer or entrant data before recording.
