# mapswithmeaning.ca

Static site for Maps with Meaning, served by GitHub Pages. Plain HTML, CSS and
a little JavaScript; no build step.

| Path | What it is |
|---|---|
| `/` | Instant redirect to the cartography page on klumpentown.com (until the portfolio moves here) |
| `/strategists/` | Campaign mapping landing page, linked from the ad on *The Strategists* |
| `404.html` | Not-found page; sends misheard URLs (`/Strategists`, `/strategist`, `/strategy`…) to `/strategists/` |

Every link and asset path is relative, so the site works both at
`https://wklumpen.github.io/maps-with-meaning/` and at `https://mapswithmeaning.ca/`.

## Files

```
index.html                 root redirect
404.html                   not-found page with the misheard-URL catcher
.nojekyll                  serve files as-is (no Jekyll)
assets/
  favicon.svg
  contours.svg             hero background motif
  fonts/                   Source Serif 4 (SIL OFL, see OFL.txt), self-hosted
strategists/
  index.html               the landing page
  style.css                all styles; the accent colour is --accent at the top
  main.js                  ?src= capture, GoatCounter, AJAX form submit
  img/                     hero and sample images (placeholders for now)
```

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000/strategists/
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
honeypot field from `_gotcha` to `botcheck` (in the HTML and in `main.js`).

## Analytics (GoatCounter)

1. Sign up at goatcounter.com and pick a code, e.g. `mapswithmeaning`.
2. Set `GOATCOUNTER_CODE` at the top of `strategists/main.js` to that code.

Analytics stay off while the placeholder is in place. GoatCounter sets no
cookies, so no consent banner is needed. What gets counted:

- Page views by path, with `?src=` kept (`/strategists/?src=ep42`) and any other
  query parameter dropped. Give each ad read its own link, e.g.
  `mapswithmeaning.ca/strategists?src=strategists-ep42`.
- A form submission, as an event at `inquiry-submitted/<src>`.

Only the landing page is tracked: the root redirect leaves before a count could
be sent.

## Images

Replace the placeholders in `strategists/img/`. They are 3:2 (1200 × 800); if
yours differ, update `width` and `height` on the `<img>` tags so the layout
doesn't jump while they load. JPEG or WebP around 1600 px wide is plenty.
When you change a file name, update the `src` and write `alt` text that says
what the map shows.

## Accent colour

`--accent` at the top of `strategists/style.css` drives buttons, links, the
flagship card and the step numbers. If you change it, keep white text on it at
4.5:1 contrast or better (or change `--accent-ink`). The placeholder images and
the favicon have the current teal written into them; they'll be replaced anyway.

## Placeholders to fill

Search the repo for `PLACEHOLDER` to find each one.

| Placeholder | Where | Notes |
|---|---|---|
| `KLUMPENTOWN_CARTOGRAPHY_URL` | `index.html` (meta refresh, canonical, script, link) | Filled with `https://klumpentown.com/maps`, where the domain forwards today. Confirm. |
| `FORM_ENDPOINT` | `strategists/index.html`, form `action` | Formspree endpoint. Until set, the form shows a "not connected" message. |
| `GOATCOUNTER_CODE` | `strategists/main.js`, line 6 | GoatCounter site code. |
| `CONTACT_EMAIL` | `strategists/index.html`, footer (`href` and text) | The form's error message reuses it. |
| `PRICE_PROFILE` | `strategists/index.html`, offer cards | "from $X", before GST |
| `PRICE_WALL` | same | |
| `PRICE_TURF` | same | |
| `PRICE_TARGETING` | same | |
| `PRICE_KEEPSAKE` | same | |
| `TURNAROUND` | `strategists/index.html` (hero headline, "How it works") and `strategists/main.js` (success message) | "about a week" delivery, "48 hours" to quote |
| `HERO_IMAGE` | `strategists/img/hero-map.svg` | One example map |
| `SAMPLE_IMAGES` | `strategists/img/sample-1.svg` to `sample-3.svg` | Each captioned "Demonstration map built from public data." |

## Later

- Move the portfolio to `/` in place of the redirect; add `/commissions/` or `/prints/`.
- Redirect old klumpentown.com portfolio URLs to their new homes.
- Cut the Klumpentown cartography page down to a short blurb and a link here.
