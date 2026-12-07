# CHALKLINE
Harbour League street soccer at night, on Gasworks Ground. This repository is one cover frame of that match: Harbour Lamps against Millrace Rooks, 1–1, 78:14 in the second half.

The page is plain Canvas 2D. No build step and no framework. Open `index.html` in a desktop browser. The canvas is 1024 by 640.

`1-cover.png` is a headless render of that same page.

```sh
# From this directory, any static server works. Opening the file directly works too.
python3 -m http.server 8731
```

Then visit the site root and you should see the cover: both goals, all 22 players, the chalk pass thread, and the match bars.
