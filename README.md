# mapswithmeaning.ca

Static site for Maps with Meaning, served by GitHub Pages. Plain HTML, CSS and
a little JavaScript; no build step.

| Path | What it is |
|---|---|
| `/` | Practice home: pitch, a grid of every map, campaign maps and commissions, about, contact |
| `/maps/<slug>/` | One page per map: the image, the write-up, and links to prints, the how-I-made-it post on klumpentown.com, and campaign maps where they fit. `/maps/` itself sends visitors to the grid on the home page |
| `/strategists/` | Campaign mapping page, linked from the ad on *The Strategists*. General campaign services, with Alberta's new ridings as one use case |
| `404.html` | Not-found page; sends misheard URLs (`/Strategists`, `/strategist`, `/strategy`…) to `/strategists/` |

Every link and asset path is relative, so the site works both at
`https://wklumpen.github.io/maps-with-meaning/` and at `https://mapswithmeaning.ca/`.

## Files

```
index.html                 practice home
img/maps/                  one WebP per map, used by the home grid and the map's page
maps/<slug>/index.html     map pages
maps/index.html            redirect to the home page grid
404.html                   not-found page with the misheard-URL catcher
.nojekyll                  serve files as-is (no Jekyll)
assets/
  site.css                 all styles for every page; colour and type tokens at the top
  site.js                  GoatCounter analytics, shared by every page
  favicon.svg
  contours.svg             hero motif (used as a mask, so it takes the palette)
  fonts/                   self-hosted fonts (SIL OFL, licences beside them)
strategists/
  index.html               the campaign page
  form.js                  ?src= capture and AJAX inquiry form
  img/                     hero and sample images (placeholders for now)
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


## Maps

Each map has one image, `img/maps/<slug>.webp`, at most 1600 px on its longest
side with metadata stripped. The home grid crops it to a square; the map's own
page shows it whole. Show a detail crop rather than the whole sellable map, and
keep full-resolution files off the site.

To add a map:

1. Export the image as WebP, 1600 px or less, into `img/maps/`.
2. Copy a page in `maps/` to `maps/<slug>/index.html` and change the title,
   description, image `src`, `width`, `height`, `alt`, year, write-up and links.
3. Add its tile to the `.tiles` list in `index.html`, newest first.
4. Fix the previous and next links in the pages on either side of it.

The maps and their write-ups were copied from klumpentown.com/maps, which is
unchanged for now.

## Images

Replace the placeholders in `strategists/img/`. They are 3:2 (1200 × 800); if
yours differ, update `width` and `height` on the `<img>` tags so the layout
doesn't jump while they load. JPEG or WebP around 1600 px wide is plenty.
When you change a file name, update the `src` and write `alt` text that says
what the map shows.

## Palette and fonts

Every colour is a variable at the top of `assets/site.css`, including the
contour and boundary motifs. `--accent` (golden yellow) is a fill: buttons,
step markers, boundary rules and tags, with `--on-accent` for text on it. Gold
is too pale for text on white, so links, focus rings and form controls have
their own variables (`--link`, `--link-line`, `--focus`, `--control`), all ink
for now: links are ink with a gold underline. If you change the accent, check
`--on-accent` on it at 4.5:1 contrast or better.

Headings are Newsreader and body text is Public Sans, both self-hosted under
`assets/fonts/` (SIL Open Font Licence). `--font-display`, `--font-body` and the
weight, tracking and size tokens beside them are the knobs.

## Placeholders to fill

Search the repo for `PLACEHOLDER` to find each one.

| Placeholder | Where | Notes |
|---|---|---|
| `FORM_ENDPOINT` | `strategists/index.html`, form `action` | Formspree endpoint. Until set, the form shows a "not connected" message. |
| `GOATCOUNTER_CODE` | `assets/site.js`, line 5 | GoatCounter site code. |
| `CONTACT_EMAIL` | `index.html` (contact section, footer), `strategists/index.html` and every `maps/<slug>/index.html` (footer) | `href` and text. The form's error message reuses the footer link. |
| `PRICE_PROFILE` | `strategists/index.html`, offer cards | "from $X", before GST |
| `PRICE_WALL` | same | |
| `PRICE_ANALYTICS` | same | |
| `PRICE_ATLAS` | same | |
| `PRICE_EDAY` | same | |
| `PRICE_KEEPSAKE` | same | |
| `TURNAROUND` | `strategists/index.html` ("How it works", step 2) and `strategists/form.js` (success message) | "48 hours" to quote. Delivery time is set per quote. |
| `HERO_IMAGE` | `strategists/img/hero-map.svg` | One example map |
| `SAMPLE_IMAGES` | `strategists/img/sample-1.svg` to `sample-3.svg` | Each captioned "Demonstration map built from public data." |

## Later

- Add the Alberta ridings maps.
- Larger crops (about 1600 px) for the maps that are now around 700 px.
- Redirect old klumpentown.com portfolio URLs to their new homes.
- Cut the Klumpentown cartography page down to a short blurb and a link here.
