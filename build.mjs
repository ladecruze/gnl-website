// Static build. `node build.mjs` writes docs/ (preview, not indexed) and dist/ (upload to hosting).
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from 'node:fs'
import { buildSync } from 'esbuild'
import { createHash } from 'node:crypto'
import { pages, icon, waIcon } from './src/pages.mjs'
import { site, wa, services, products, homeFaq, voiceFaq } from './src/data.mjs'

const bundle = (entry, loader) => buildSync({ entryPoints: [entry], bundle: true, minify: true, write: false, target: ['es2020', 'safari15', 'chrome100'], external: ['*.woff2', '*.webp'], ...loader }).outputFiles[0].text
const css = bundle('src/css/site.css'), js = bundle('src/js/app.js', { format: 'esm' })
const v = createHash('md5').update(css + js).digest('hex').slice(0, 8)

const business = { '@context': 'https://schema.org', '@type': 'Electrician', '@id': site.url + '#business', name: site.name, url: site.url, telephone: site.phone, email: site.email, image: site.url + 'assets/images/rooms/living-evening.webp', logo: site.url + 'assets/logos/icon-512.png', description: 'Smart home automation, AI voice control and electrical work in Chennai, plus supply of smart switches, locks, curtains, sensors and lighting to businesses.', address: { '@type': 'PostalAddress', addressLocality: 'Chennai', addressRegion: 'Tamil Nadu', addressCountry: 'IN' }, areaServed: { '@type': 'City', name: 'Chennai' }, hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Home automation services', itemListElement: services.flatMap((g) => g.items).map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.what } })) } }
const faqLd = (l) => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: l.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })

function render(p, preview) {
  const r = p.slug === '404' ? (preview ? '/gnl-website/' : '/') : p.slug ? '../' : './'
  const links = pages.filter((x) => x.nav).map((x) => `<a href="${r}${x.slug && x.slug + '/'}"${x === p ? ' aria-current="page"' : ''}>${x.nav.replace('&', '&amp;')}</a>`).join('')
  const canonical = site.url + (p.slug ? p.slug + '/' : '')
  const e = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;')
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${e(p.title)}</title>
<meta name="description" content="${e(p.desc)}">
${preview || p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#0c1625">
<meta property="og:type" content="website"><meta property="og:locale" content="en_IN"><meta property="og:site_name" content="${e(site.name)}">
<meta property="og:title" content="${e(p.title)}"><meta property="og:description" content="${e(p.desc)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${site.url}assets/images/share.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${r}assets/logos/favicon.png"><link rel="apple-touch-icon" href="${r}assets/logos/apple-touch-icon.png"><link rel="manifest" href="${r}site.webmanifest">
<link rel="preload" href="${r}assets/fonts/unbounded.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${r}assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}assets/site.css?v=${v}">
<script type="module" src="${r}assets/app.js?v=${v}"></script>
<script type="application/ld+json">${JSON.stringify(p.faq ? [business, faqLd(p.faq)] : business)}</script>
</head>
<body data-tone="${p.tone}">
<a class="skip" href="#main">Skip to content</a>
<header class="bar"><div class="wrap">
<a class="logo" href="${r}" aria-label="GNL Electrical &amp; Automation, home"><img class="for-dark" src="${r}assets/logos/gnl-logo-on-dark.webp" alt="" width="900" height="540"><img class="for-light" src="${r}assets/logos/gnl-logo-on-light.webp" alt="" width="900" height="540"></a>
<nav id="menu" aria-label="Main">${links}<a class="btn go" href="${r}contact/">Free consultation<b data-count hidden></b></a></nav>
<button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
</div></header>
<main id="main" tabindex="-1">${p.body(r)}</main>
<footer class="foot"><div class="wrap"><div class="foot-top"><img src="${r}assets/logos/gnl-logo-on-dark.webp" alt="GNL Electrical &amp; Automation" width="900" height="540" loading="lazy">
<nav aria-label="Footer">${links}<a href="${r}contact/">Contact</a></nav>
<div class="foot-contact"><a href="tel:${site.phone}">${site.phoneText}</a><a href="mailto:${site.email}">${site.email}</a><span>Chennai, Tamil Nadu, India</span></div></div>
<p>© 2026 ${e(site.name)}</p></div></footer>
<a class="wa" href="${wa('Hello GNL, I have a question.')}" target="_blank" rel="noopener" aria-label="Chat with GNL on WhatsApp">${waIcon}</a>
<div class="toast" role="status" aria-live="polite"></div>
</body></html>`
}

// 3D viewers: original GNL code, with embedded files replaced by cached ones and a comfort stylesheet on top.
function viewer(name) {
  const over = `<link rel="stylesheet" href="../../assets/studio.css?v=${v}">`
  let h = readFileSync(`src/studio/${name}.html`, 'utf8')
    .replace(/ASSET_engine/g, '../../assets/3d/engine.js').replace(/ASSET_geist/g, '../../assets/fonts/geist.woff2')
    .replace(/(\w+): "ASSET_texture_\d+"/g, '$1: "../../assets/3d/textures/$1.webp"')
    .replace(/· Ctrl \+ scroll or pinch to zoom/g, 'and pinch to zoom')
  const i = h.indexOf('</style>') + 8
  h = h.slice(0, i) + over + h.slice(i)
  return `<!doctype html><html lang="en-IN"><meta name="robots" content="noindex">${h}</html>`
}

for (const [out, preview] of [['docs', true], ['dist', false]]) {
  rmSync(out, { recursive: true, force: true }); mkdirSync(out)
  cpSync('src/assets', out + '/assets', { recursive: true })
  writeFileSync(out + '/assets/site.css', css); writeFileSync(out + '/assets/app.js', js)
  writeFileSync(out + '/assets/studio.css', bundle('src/css/studio.css'))
  for (const p of pages) { const f = p.file || (p.slug ? p.slug + '/index.html' : 'index.html'); if (p.slug && !p.file) mkdirSync(`${out}/${p.slug}`, { recursive: true }); writeFileSync(`${out}/${f}`, render(p, preview)) }
  mkdirSync(out + '/studio/viewer', { recursive: true })
  for (const n of ['switches', 'curtains', 'infrared']) writeFileSync(`${out}/studio/viewer/${n}.html`, viewer(n))
  writeFileSync(out + '/site.webmanifest', JSON.stringify({ name: site.name, short_name: 'GNL', start_url: './', display: 'browser', background_color: '#0c1625', theme_color: '#0c1625', icons: [192, 512].map((n) => ({ src: `assets/logos/icon-${n}.png`, sizes: `${n}x${n}`, type: 'image/png' })) }))
  if (preview) { writeFileSync(out + '/.nojekyll', ''); writeFileSync(out + '/robots.txt', 'User-agent: *\nDisallow: /\n'); continue }
  const live = pages.filter((p) => !p.noindex)
  writeFileSync(out + '/robots.txt', `User-agent: *\nAllow: /\nDisallow: /studio/viewer/\n\nSitemap: ${site.url}sitemap.xml\n`)
  writeFileSync(out + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${live.map((p) => `<url><loc>${site.url}${p.slug ? p.slug + '/' : ''}</loc></url>`).join('\n')}\n</urlset>\n`)
  writeFileSync(out + '/llms.txt', `# ${site.name}\n\n> Smart home automation, AI voice control and electrical work in Chennai, India. GNL installs in homes and supplies products to businesses.\n\nPhone and WhatsApp: ${site.phoneText}\nEmail: ${site.email}\nArea: Chennai, Tamil Nadu, India\nVoice assistants: Amazon Alexa, Google Assistant, Apple Siri\n\n## Pages\n${live.map((p) => `- [${p.title}](${site.url}${p.slug ? p.slug + '/' : ''}): ${p.desc}`).join('\n')}\n\n## Home services\n${services.flatMap((g) => g.items).map((s) => `- ${s.name}: ${s.what}`).join('\n')}\n\n## Products\n${products.map((p) => `- ${p.name}: ${p.line} ${p.specs.join(', ')}.`).join('\n')}\n\n## Common questions\n${[...homeFaq, ...voiceFaq].map(([q, a]) => `### ${q}\n${a}`).join('\n\n')}\n`)
  writeFileSync(out + '/.htaccess', `ErrorDocument 404 /404.html\nOptions -Indexes\nRewriteEngine On\nRewriteCond %{HTTPS} off\nRewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]\nRewriteRule ^check(\\]|%5D)?\\.html$ /studio/ [L,R=301]\nRewriteRule ^GNL\\.pdf$ /assets/brochure/gnl-smart-home-brochure.pdf [L,R=301]\n<IfModule mod_deflate.c>\nAddOutputFilterByType DEFLATE text/html text/css application/javascript text/javascript application/json image/svg+xml\n</IfModule>\n<IfModule mod_expires.c>\nExpiresActive On\nExpiresByType image/webp "access plus 7 days"\nExpiresByType font/woff2 "access plus 1 year"\nExpiresByType text/css "access plus 1 year"\nExpiresByType application/javascript "access plus 1 year"\nExpiresByType text/javascript "access plus 1 year"\nExpiresByType text/html "access plus 0 seconds"\n</IfModule>\n`)
}
console.log('built', v, 'css', css.length, 'js', js.length)
