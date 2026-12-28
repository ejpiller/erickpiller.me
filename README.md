# erickpiller.me

Static HTML and CSS for Erick Piller’s portfolio. There is no build step: everything in `site/` is served as is.

| File | Page |
| --- | --- |
| `site/index.html` | Home and portfolio |
| `site/about.html` | About Me |
| `site/contact.html` | Contact (sends to the existing Google Form) |
| `site/nomad.html` | NOMA(D) case study |
| `site/home.html` | Redirect from the old `/home` address |
| `site/assets/site.js` | Opens courses, videos, and the tool on the page, and runs the line-break demo. Without it, everything opens as ordinary links. |

Interrobang is linked at interrobang.fyi. The Storyline courses, Remove Line Breaks, the measurement graphic, and the participant guide are served from the `piller` S3 bucket. The two videos are on YouTube.

## Design

The site shows an editor at work. Blue pencil (`--pencil`) is reserved for edits, links, and buttons; everything else is navy, cool gray, or white, so the projects supply the color. Colors are set at the top of `site/assets/style.css`.

Type: Schibsted Grotesk throughout, with Covered By Your Grace for the handwritten marks. Both are self-hosted.

## Preview locally

    npx serve site

## Deploy

**GitHub Pages:** in Settings > Pages, set Source to “GitHub Actions.” Each push to `main` then runs `.github/workflows/pages.yml`.

**Cloudflare Pages:** connect the repository, leave the build command empty, and set the output directory to `site`. Delete the GitHub workflow if you use this option.

## Moving the domain (after approval)

Nothing here changes DNS. For GitHub Pages:

1. In Settings > Pages, enter `www.erickpiller.me` as the custom domain. Do this last, since it redirects the github.io preview to the domain.
2. At Squarespace Domains, point the `www` CNAME to `<username>.github.io`.
3. Replace the records for the bare domain with A records for 185.199.108.153, 185.199.109.153, 185.199.110.153, and 185.199.111.153.
4. Leave any MX and TXT records alone.
5. Turn on “Enforce HTTPS” once GitHub has issued the certificate.

Cloudflare Pages can serve `www` through a CNAME too, but serving the bare domain there requires moving the domain’s nameservers to Cloudflare.
