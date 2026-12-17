# Asset Register

This register tracks visual assets bundled in `public/` or hotlinked from external hosts, along with their creators, original URLs, local modifications, and reuse verification status.

## 1. Homepage Rotating Paintings (D.E.C. / Davide Edoardo Cassano)

All active homepage paintings are converted to WebP (`public/<name>.webp` for desktop, max 1600px, and `public/<name>-mobile.webp` for mobile/touch, max 820px) and rendered on canvas with edge framing and dark text-legibility gradients.

| Local files | Work / subject | Creator | Attribution URL | Local modifications | Reuse permission |
|---|---|---|---|---|---|
| `dec6.webp`, `dec6-mobile.webp` | Girl holding a mirror to a robot | Davide Edoardo Cassano (D.E.C.) | https://dec-art.it/pages/dec-art-gallery#shopify-section-template--33216470483283__featured_columns_XqwcQL | Cropped border (38px inset), blurred left-edge backdrop synthesized in canvas, WebP re-encode | Needs explicit artist confirmation for long-term public hosting |
| `hourglass.webp`, `hourglass-mobile.webp` | Traveller climbing with an hourglass | Davide Edoardo Cassano (D.E.C.) | https://www.facebook.com/photo?fbid=1713814286967059&set=pcb.1713814406967047 | Portrait crop framed over blurred detail backdrop, WebP re-encode | Needs explicit artist confirmation |
| `rider.webp`, `rider-mobile.webp` | Rider approaching a sleeping-face city | Davide Edoardo Cassano (D.E.C.) | https://dec-art.it/pages/dec-art-gallery | Border crop, WebP re-encode | Needs explicit artist confirmation |
| `dec-monochrome.webp`, `dec-monochrome-mobile.webp` | Monochrome procession beneath lotus & winged skull | Davide Edoardo Cassano (D.E.C.) | https://dec-art.it/pages/dec-art-gallery | WebP re-encode | Needs explicit artist confirmation |
| `samsara.webp`, `samsara-mobile.webp` | *The Samsara Simulation* | Davide Edoardo Cassano (D.E.C.) | https://www.facebook.com/decArt.it/photos/the-samsara-simulation-a-temple-on-the-edge-of-time-and-space-a-master-as-old-as/612528347095664/ | WebP re-encode | Needs explicit artist confirmation |
| `dec-monk.webp`, `dec-monk-mobile.webp` | Wired meditating figure before monoliths | Davide Edoardo Cassano (D.E.C.) | https://www.facebook.com/decArt.it (replace with direct post permalink when available) | WebP re-encode | Needs explicit artist confirmation |
| `dec-web.webp`, `dec-web-mobile.webp` | Figure reaching toward winged skeletal creature in golden grid | Davide Edoardo Cassano (D.E.C.) | https://www.facebook.com/decArt.it (replace with direct post permalink when available) | WebP re-encode | Needs explicit artist confirmation |
| `dec-temple.webp`, `dec-temple-mobile.webp` | Multi-faced figure before twin-serpent temple | Davide Edoardo Cassano (D.E.C.) | https://www.facebook.com/decArt.it (replace with direct post permalink when available) | WebP re-encode | Needs explicit artist confirmation |
| `dec-helix.webp`, `dec-helix-mobile.webp` | Meditating figure beneath cosmic DNA helix & nested eyes | Davide Edoardo Cassano (D.E.C.) | https://www.facebook.com/decArt.it (replace with direct post permalink when available) | WebP re-encode | Needs explicit artist confirmation |
| `dec-overvision.webp`, `dec-overvision-mobile.webp` | *Over-vision* (2019) | Davide Edoardo Cassano (D.E.C.) | https://www.reddit.com/r/Art/comments/ebxj4i/overvision_me_ink_and_watercolors_on_paper_2019/ | WebP re-encode | Needs explicit artist confirmation |

## 2. Site Illustrations & Decorative Plates

| Local file | Usage | Source / origin | Local modifications | Reuse permission |
|---|---|---|---|---|
| `dream-underwater.webp` | Lucid dreaming hover preview & About Me banner | Generated / site artwork | WebP re-encode (max 1400px) | Project asset (verify original prompt/license if third-party) |
| `aperture.webp` | Blog/Research/Projects background plate & Playground of Tomorrow portal card | Generated / site artwork | WebP re-encode | Project asset |
| `ink-study.webp` | Nexus background plate & Better Futures portal card | Generated / site artwork | WebP re-encode | Project asset |
| `lattice.webp` | Alternating Blog mosaic header & AI Alignment portal card | Generated / site artwork | WebP re-encode | Project asset |
| `og-preview.jpg` | Open Graph & Twitter social card (`1200×630`) | Derived from `dec-helix` + site typography | Cropped & composited `1200×630` JPEG | Same provenance as `dec-helix` |
| `favicon.svg` | Browser favicon (Ouroboros mark) | Original site SVG | None | Site-owned |
| `hammer.svg` | Custom shatter-wall hover cursor | Original site SVG | None | Site-owned |

## 3. Personal Photographs & Video Thumbnails

| Local path / URL | Usage | Owner / source | Modifications | Reuse permission |
|---|---|---|---|---|
| `public/wh40k/wh40k-01.jpg` – `wh40k-06.jpg` | Warhammer 40K Blood Angels collection (Home hover + About Me) | Personal photographs (downloaded from author's Google Drive) | Compressed JPEG | Author-owned |
| `public/urbex/urbex-01.jpg` – `urbex-17.jpg` | Urban exploration gallery (Home hover + About Me carousel) | Personal photographs (downloaded from author's Google Drive) | Compressed JPEG | Author-owned |
| `public/hand.webp` | Magnet implants video thumbnail | Author's YouTube video (`UWJwksQClcM`) | WebP re-encode | Author-owned |
| `public/hidan-cosplay.webp` | About Me → Nonsense projects → Cosplay (Hidan) & Home tentacle | Personal photograph | WebP re-encode | Author-owned |
| `public/cosplay/scorpion-01.webp` – `scorpion-04.webp` | About Me → Cosplay (Scorpion) & Home tentacle | Personal photographs (downloaded from author's Google Drive) | Compressed WebP (max 1400px) | Author-owned |
| `public/cosplay/skeleton-ninja-01.webp` – `skeleton-ninja-03.webp` | About Me → Cosplay (Skeleton Ninja) & Home tentacle | Personal photographs (downloaded from author's Google Drive) | Compressed WebP (max 1400px) | Author-owned |
| Google Drive `/preview` iframes & `/thumbnail` posters (10 Skeleton Ninja videos) | About Me → Cosplay (Skeleton Ninja) click-to-play video carousel | Personal videos streamed directly from author's Google Drive (not stored in repo) | Streamed on demand | Author-owned |
| `https://i.ytimg.com/vi/...` | Thumbnails for author's YouTube videos (`EU_obsIUCwc`, `wJSxviBw5n4`, `1cJKEKF63jg`) | Author's YouTube channel (`@Playground_Of_Tomorrow`) | Hotlinked from YouTube CDN | Author-owned |
| `https://drive.google.com/thumbnail?id=1az1BzbF2v3JRJIDW7bCgHGEONEuzxOJN&sz=w2000` | Cloud Ceiling project cover image | Author's Google Drive | Hotlinked | Author-owned |

## 4. Book Covers (`public/covers/`)

| Local path | Usage | Source | Reuse note |
|---|---|---|---|
| `public/covers/*.jpeg`, `*.png` | Bookshelf (`CoverGrid.tsx`), Reading sci-fi hover scatter, Post-scarcity utopia cards | Publisher book cover art & LessWrong cover art (`fun-theory.png`) | Used as low-resolution bibliographic/review thumbnails identifying books read on personal bookshelf |

## 5. Nexus & Vault Embedded Images

- Markdown notes inside `Nexus/` and `vaults/` reference externally hosted images (primarily Cloudinary `res.cloudinary.com` and Google Drive thumbnails) resolved via `src/utils/imageHelper.tsx`.
