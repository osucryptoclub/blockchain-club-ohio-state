# Fonts for social images

TrueType copies of the site's typefaces, read by `src/lib/social.tsx` when it draws the
link previews (`opengraph-image`). The pages themselves load the same families through
`next/font/google`; the image renderer can only read TrueType, so these are kept here.

| File | Family | License |
| --- | --- | --- |
| `archivo-expanded-800.ttf` | Archivo, width 125, weight 800 | SIL Open Font License 1.1 |
| `inter-400.ttf` | Inter, weight 400 | SIL Open Font License 1.1 |
| `plex-mono-500.ttf` | IBM Plex Mono, weight 500 | SIL Open Font License 1.1 |

All three were downloaded from Google Fonts.
