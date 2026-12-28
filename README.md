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

Flat geometric shapes in black, red, blue, and yellow on a pale ground. Each project is a card with its own shape, a picture, and a full-width button. Colors are set at the top of `site/assets/style.css`; the shapes are inline SVG in the pages.

The opening shapes slide into place once on load, and cards respond to the pointer. Motion is off for visitors who ask their device to reduce it.

Type: Jost, self-hosted.

## Preview locally

    npx serve site

## Deploy

**GitHub Pages:** in Settings > Pages, set Source to “GitHub Actions.” Each push to `main` then runs `.github/workflows/pages.yml`.

**Cloudflare Pages:** connect the repository, leave the build command empty, and set the output directory to `site`. Delete the GitHub workflow if you use this option.

## Moving the domain (after approval)

Nothing in this repository changes DNS. These steps are for GitHub Pages. The site may be unreachable, or show a certificate warning, for a short time during the switch.

**On GitHub**

1. In this repository, open Settings > Pages. Under “Custom domain,” enter `www.erickpiller.me` and click Save. GitHub will say the DNS check failed; that is expected until the next steps are done. From this point, the github.io address redirects to the domain.

**At Squarespace Domains** (choose erickpiller.me, then its DNS settings)

2. Edit the `www` CNAME record. Change its value from `ghs.googlehosted.com` to `ejpiller.github.io`, with no `https://` and no repository name.
3. The bare domain currently goes through Squarespace (A record `198.49.23.144`), probably because of a forwarding rule. Remove that rule and any existing A record for `@`, then add four A records for `@`:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`
4. Leave the two MX records (`mxa.mailgun.org` and `mxb.mailgun.org`) and the TXT record beginning `v=spf1` alone. They handle the domain’s email. Leave the nameservers alone too.

**Afterward**

5. Wait for the change to spread. The old `www` record can be cached for up to an hour and the old bare-domain record for up to four hours.
6. Back in Settings > Pages, turn on “Enforce HTTPS.” GitHub says this can take up to 24 hours to become available.
7. Check that `https://www.erickpiller.me` and `erickpiller.me` both open the new site.

**To undo:** set the `www` CNAME back to `ghs.googlehosted.com`, replace the four A records with the Squarespace forwarding rule, and remove the custom domain on GitHub. Keep the old Google Site until the new one has been working for a few days.

Records as of December 28, 2026. Cloudflare Pages can serve `www` through a CNAME too, but serving the bare domain there requires moving the nameservers to Cloudflare.
