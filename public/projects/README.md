# Project media

Drop your screenshots and videos here. Files in `public/` are served from the
site root, so a file at `public/projects/r3f-demo.mp4` is referenced in
`src/data/projects.ts` as `/projects/r3f-demo.mp4`.

For the R3F project (entry `02`), the data file currently expects:

- `r3f-cover.jpg`  — card cover image (16:9 looks best)
- `r3f-demo.mp4`   — demo video (mp4 with H.264 plays everywhere; also fine: .webm)
- `r3f-1.jpg`, `r3f-2.jpg`, `r3f-3.jpg` — screenshots

Rename these to whatever you like — just keep the filenames in sync with the
`cover`, `video`, and `shots` fields in `src/data/projects.ts`.

Tips:
- Keep the video reasonably small (compress to ~5–15 MB) so the page loads fast.
- Use `.jpg` for photos/screenshots, `.png` only if you need transparency.
