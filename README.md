# dintherius.art

Site for limited-edition prints by Dintherius.

Static HTML, CSS, and a little JavaScript. Published as Cloudflare Workers static assets via Wrangler. Not GitHub Pages.

## Preview locally

From this directory:

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

`_headers` sets Content-Type on Cloudflare. A plain local server does not read that file; browsers still render the pages locally.

## Editing works

All works, and the shared print details, live in [`js/works.js`](js/works.js). The homepage and the contact form read that file. After changing it, regenerate the static pages:

```bash
python3 scripts/build-pages.py
```

That writes `works/mondrian-models-i.html` through `works/mondrian-models-vii.html`, the list in `works.html`, and `sitemap.xml`.

To add a work, append an object to `WORKS` with `id`, `slug`, `title`, `image`, and `date`, then run the build script. The works index lists works newest first.

The homepage shows the work with `featured: true`. If more than one is featured, the latest date is used. If none is featured, the latest date is used. `index.html?id=07` opens that work in the same landing view.

`paper` is Hahnemühle, the brand only. Do not add a stock name.

An optional second image uses `inSitu: "images/example.jpg"`. When that field is absent, the work page shows nothing extra.

Images currently used: `images/mondrian-models-01.jpg` through `images/mondrian-models-07.jpg`. Replace the file and keep the name, or change `image` in `works.js`. Show the file in full. Do not crop its outer edge.

These jpgs are temporary sheets, not the prints. Regenerate them with:

```bash
python3 scripts/make-placeholders.py
```

Set `placeholder: false` once a real photograph is in place, then run the build script again.

`work.html?id=07` redirects to the matching static page.

## About

Replace the sentence in [`about.html`](about.html) when the statement is ready.

## Contact form

The form is set up for [Formspree](https://formspree.io), or a similar service, and is not connected yet.

1. Create a form on Formspree.
2. Open `contact.html`.
3. Replace `https://formspree.io/f/REPLACE_ME` with your own address, for example `https://formspree.io/f/abcdwxyz`.

Fields sent: `name`, `email`, `work` (optional), `message`. The subject is the hidden field `_subject`.

While `REPLACE_ME` is in the address, nothing is sent. The page says the form is not yet active.

## Publish on Cloudflare

Not GitHub Pages. On a machine signed in to the Cloudflare account:

```bash
npx wrangler login
npx wrangler deploy
```

`wrangler.jsonc` names the project `dintherius-art` and publishes this directory as static assets (`"assets": { "directory": "." }`). Keep `_headers` in that directory so SVG, HTML, CSS, and images are served with the correct Content-Type.

This repository does not attach a custom domain.
