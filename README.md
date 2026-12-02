# dintherius.art

Site for limited-edition prints by Dintherius.

Static HTML and CSS, with a small script that reads the works from one file. Published as Cloudflare Workers static assets via Wrangler. Not GitHub Pages.

## Preview locally

From this directory:

```bash
python3 -m http.server 8080
```

Open http://localhost:8080

Opening `index.html` directly in the browser also works.

## Editing works

All works, and the shared print details, live in [`js/works.js`](js/works.js). The homepage, the works index, each work page, and the Work field on the contact form read that file.

To add a work, append an object to `WORKS`. It does not have to belong to any existing group. Give it an `id`, `title`, `image`, and `date`. The works index lists works newest first.

The homepage shows the work with `featured: true`. If more than one is featured, the latest date is used. If none is featured, the latest date is used.

`paper` is left empty. The work page shows a paper line only when `paper` on that work, or on `EDITION`, is a non-empty string. Do not invent a paper name.

Images currently used: `images/mondrian-models-01.jpg` through `images/mondrian-models-07.jpg`. Replace the file and keep the name, or change `image` in `works.js`. Show the file in full. Do not crop its outer edge.

These jpgs are temporary colour fields, not the prints. Regenerate them with:

```bash
python3 scripts/make-placeholders.py
```

Set `placeholder: false` once a real photograph is in place. The note about the temporary image then disappears from that work.

About and contact are ordinary HTML: [`about.html`](about.html) and [`contact.html`](contact.html).

## Contact form

The form is set up for [Formspree](https://formspree.io), or a similar service, and is not connected yet.

1. Create a form on Formspree.
2. Open `contact.html`.
3. Replace `https://formspree.io/f/REPLACE_ME` with your own address, for example `https://formspree.io/f/abcdwxyz`.

Fields sent: `name`, `email`, `work` (optional), `message`. The subject is the hidden field `_subject`.

While `REPLACE_ME` is in the address, nothing is sent. The page says the form is not yet active.

After a real submission, Formspree shows its own thank-you page. To stay on this site, add a hidden field with an absolute URL on the site’s domain:

```html
<input type="hidden" name="_next" value="https://dintherius.art/thanks.html">
```

That page does not exist yet. Add it when the form is connected.

## Publish on Cloudflare

Not GitHub Pages. On a machine signed in to the Cloudflare account:

```bash
npx wrangler login
npx wrangler deploy
```

`wrangler.jsonc` names the project `dintherius-art` and publishes this directory as static assets (`"assets": { "directory": "." }`).

This repository does not attach a custom domain.
