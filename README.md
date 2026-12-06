# mapswithmeaning.ca

Static site for Maps with Meaning, served by GitHub Pages. Plain HTML, CSS and
a little JavaScript; no build step.

| Path | What it is |
|---|---|
| `/` | Practice home: pitch, the two ways in (campaign maps, portfolio), selected work, about, contact |
| `/strategists/` | Campaign mapping page, linked from the ad on *The Strategists*. General campaign services, with Alberta's new ridings as one use case |
| `/palettes/` | TEMPORARY palette and font samples; delete once both are chosen |
| `404.html` | Not-found page; sends misheard URLs (`/Strategists`, `/strategist`, `/strategy`…) to `/strategists/` |

Every link and asset path is relative, so the site works both at
`https://wklumpen.github.io/maps-with-meaning/` and at `https://mapswithmeaning.ca/`.

## Files

```
index.html                 practice home
img/                       home page images (placeholders for now)
404.html                   not-found page with the misheard-URL catcher
.nojekyll                  serve files as-is (no Jekyll)
assets/
  site.css                 all styles for every page; palette and type tokens at the top
  site.js                  GoatCounter analytics, shared by every page
  favicon.svg
  contours.svg             hero motif (used as a mask, so it takes the palette)
  fonts/                   self-hosted fonts (SIL OFL, licences beside them)
strategists/
  index.html               the campaign page
  form.js                  ?src= capture and AJAX inquiry form
  img/                     hero and sample images (placeholders for now)
palettes/                  TEMPORARY palette and font samples
```

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/ and http://localhost:8000/strategists/
```

GoatCounter ignores `localhost`, so local visits aren't counted.

## Deploy

GitHub Pages serves the `main` branch from the repository root
(Settings → Pages → Deploy from a branch → `main` / `/ (root)`). Push to `main`
and the site updates within a minute or two.

Current address: <https://wklumpen.github.io/maps-with-meaning/strategists/>

## Move to mapswithmeaning.ca

Do this before the ad airs: until DNS points here, `mapswithmeaning.ca/strategists`
goes to the registrar's forward to klumpentown.com, not to this page.

1. At the registrar, remove the URL forwarding on mapswithmeaning.ca.
2. Add these DNS records (GitHub's published Pages addresses):

   | Host | Type | Value |
   |---|---|---|
   | `@` | A | `185.199.108.153` |
   | `@` | A | `185.199.109.153` |
   | `@` | A | `185.199.110.153` |
   | `@` | A | `185.199.111.153` |
   | `@` | AAAA | `2606:50c0:8000::153` |
   | `@` | AAAA | `2606:50c0:8001::153` |
   | `@` | AAAA | `2606:50c0:8002::153` |
   | `@` | AAAA | `2606:50c0:8003::153` |
   | `www` | CNAME | `wklumpen.github.io` |

3. Recommended: verify the domain for your account (GitHub → Settings → Pages →
   Add a domain) so no one else can claim it on Pages.
4. Add a file named `CNAME` at the repo root containing one line,
   `mapswithmeaning.ca`, and push. (Or set the custom domain in Settings →
   Pages, which commits the same file.)
5. Once the certificate is issued (minutes to an hour), tick **Enforce HTTPS**.
6. Check: `dig mapswithmeaning.ca +short` lists the four A addresses, and
   <https://mapswithmeaning.ca/strategists/> and `https://www.mapswithmeaning.ca/strategists/`
   both load the page.

After the switch, `wklumpen.github.io/maps-with-meaning/…` redirects to the
custom domain on its own.

## Inquiry form (Formspree)

The form posts to [Formspree](https://formspree.io). Its only setting is the
form's `action` attribute in `strategists/index.html`:

1. Create a form at formspree.io, sending to the inbox you want.
2. Replace `action="FORM_ENDPOINT"` with the endpoint it gives you, e.g.
   `action="https://formspree.io/f/abcdwxyz"`.
3. Send one test inquiry and confirm it in the email Formspree sends you.

With JavaScript, the page submits in place and shows the result inline. Without
it, the browser posts to Formspree and lands on Formspree's thank-you page.
`_gotcha` is Formspree's honeypot field; `src` records `?src=` or
`strategists-direct`; `_subject` sets the email subject line.

The free plan allows 50 submissions a month, which should cover a launch.

To use Web3Forms instead: set `action` to `https://api.web3forms.com/submit`,
add `<input type="hidden" name="access_key" value="ACCESS_KEY">`, and rename the
honeypot field from `_gotcha` to `botcheck` (in the HTML and in `form.js`).

## Analytics (GoatCounter)

1. Sign up at goatcounter.com and pick a code, e.g. `mapswithmeaning`.
2. Set `GOATCOUNTER_CODE` at the top of `assets/site.js` to that code.

Analytics stay off while the placeholder is in place. GoatCounter sets no
cookies, so no consent banner is needed. What gets counted:

- Page views by path, with `?src=` kept (`/strategists/?src=ep42`) and any other
  query parameter dropped. Give each ad read its own link, e.g.
  `mapswithmeaning.ca/strategists?src=strategists-ep42`.
- A form submission, as an event at `inquiry-submitted/<src>`.


## Images

Replace the placeholders in `img/` (home page) and `strategists/img/`. They are 3:2 (1200 × 800); if
yours differ, update `width` and `height` on the `<img>` tags so the layout
doesn't jump while they load. JPEG or WebP around 1600 px wide is plenty.
When you change a file name, update the `src` and write `alt` text that says
what the map shows.

## Palette and fonts

Every colour is a variable at the top of `assets/site.css`, including the
contour and boundary motifs. `--accent` is a fill (buttons, step markers,
boundary rules, tags) with `--on-accent` for text on it. Golden yellow is too
pale for text on white, so links, focus rings and form controls have their own
variables (`--link`, `--link-line`, `--focus`, `--control`), all ink for now.

Fonts are tokens too: `--font-display` for headings, `--font-body` for the rest,
with weight, width, tracking and size beside them.

On trial (compare at `/palettes/`, or add `?palette=` and `?fonts=` to any page):

- Palettes: `gold` (default), `survey`, `atlas`
- Fonts: `source` (default; Source Serif 4 + Source Sans 3), `news`
  (Newsreader + Public Sans), `archivo` (Archivo, condensed headings)

Once both are chosen:

1. In `assets/site.css`, make the chosen palette and font blocks the `:root`
   ones, and delete the others along with the unused `@font-face` rules.
2. Delete the unused font files and their `OFL-*.txt` from `assets/fonts/`.
3. Delete the `TEMPORARY preview switch` script from the `<head>` of
   `index.html` and `strategists/index.html`, and add a
   `<link rel="preload" … as="font" type="font/woff2" crossorigin>` for the
   heading font in its place.
4. Delete `palettes/`.

## Placeholders to fill

Search the repo for `PLACEHOLDER` to find each one.

| Placeholder | Where | Notes |
|---|---|---|
| `KLUMPENTOWN_CARTOGRAPHY_URL` | `index.html`, portfolio links | Filled with `https://klumpentown.com/maps`, where the domain forwards today. Confirm. |
| `FORM_ENDPOINT` | `strategists/index.html`, form `action` | Formspree endpoint. Until set, the form shows a "not connected" message. |
| `GOATCOUNTER_CODE` | `assets/site.js`, line 5 | GoatCounter site code. |
| `CONTACT_EMAIL` | `index.html` (contact section, footer) and `strategists/index.html` (footer) | `href` and text. The form's error message reuses the footer link. |
| `PRICE_PROFILE` | `strategists/index.html`, offer cards | "from $X", before GST |
| `PRICE_WALL` | same | |
| `PRICE_TURF` | same | |
| `PRICE_TARGETING` | same | |
| `PRICE_KEEPSAKE` | same | |
| `TURNAROUND` | `strategists/index.html` (headline, "Short timelines", "How it works") and `strategists/form.js` (success message) | "about a week" delivery, "48 hours" to quote |
| `HERO_IMAGE` | `strategists/img/hero-map.svg` | One example map |
| `SAMPLE_IMAGES` | `strategists/img/sample-1.svg` to `sample-3.svg` | Each captioned "Demonstration map built from public data." |
| `LANDER_HERO_IMAGE`, `LANDER_HERO_CAPTION` | `img/lander-hero.svg`, `index.html` | Your strongest map, with title and year |
| `FEATURED_MAPS` | `img/feature-1.svg` to `feature-3.svg`, `index.html` | Three maps for "Selected work", with captions and alt text |

## Later

- Move the portfolio here, under `/` or `/work/`; add `/commissions/` or `/prints/`.
- Redirect old klumpentown.com portfolio URLs to their new homes.
- Cut the Klumpentown cartography page down to a short blurb and a link here.
