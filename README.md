# GNL Electrical & Automation website

Static site for homes (B2C) and business supply (B2B). No backend and no framework at run time. Pages are real HTML files with their own addresses, and moving between them swaps the page content in the DOM without a reload.

- Preview: https://ladecruze.github.io/gnl-website/ (hidden from search engines)
- Live site: https://gnlelectricalautomation.in

## Commands

```sh
npm install
npm run build   # writes docs/ and dist/
npm test        # the seven release checks, needs Google Chrome
npm test -- links spelling   # only some of them
```

| Folder | What it is |
| --- | --- |
| `docs/` | Preview build, served by GitHub Pages |
| `dist/` | Production build. Upload everything inside it to `public_html`, including the hidden `.htaccess`. Not kept in git |

Both are written by the build, so make changes in `src/` only.

## Where to change things

| To change | Edit |
| --- | --- |
| Phone, email, services, products, reviews, reels, FAQs | `src/data.mjs` |
| Page text and layout | `src/pages.mjs` |
| Colours, type, spacing | `src/css/site.css` |
| The house drawing on the Homes page | `src/house.mjs` |
| 3D models (switches, curtains, IR remote) | `src/studio/` |
| Logos | `src/assets/logos/` |
| Product and room photos | `src/assets/images/` |
| 3D textures and engine | `src/assets/3d/` |
| Names the spelling check should accept | `tests/words.txt` |

Product photos are 1200 x 900 WebP. Light products sit on the navy background and dark products on the mint one.

## Release checks

`tests/check.mjs` runs spelling, clicks, navigation, images and animation, 3D models, links, and email and WhatsApp. It covers desktop and phone, and checks nine screen widths from 320 to 1920 for sideways scrolling.

The enquiry form has no server. It writes the message and opens WhatsApp or the visitor's email app, where they send it themselves.
