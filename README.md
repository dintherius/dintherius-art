# dintherius.art

Eerste versie van de site voor de prenten van Jos van Dinther (dintherius), serie Mondrian Models.

Statische HTML, dezelfde aanpak als de schrijverssite: Cloudflare Workers met static assets via Wrangler. Geen GitHub Pages. Geen framework.

## Lokaal bekijken

Vanuit deze map:

```bash
python3 -m http.server 8080
```

Open daarna http://localhost:8080

`index.html` direct openen in de browser werkt ook. De galerij, de werkpagina en de keuzelijst op het contactformulier gebruiken een klein script (`js/works.js`).

## Werken aanpassen

Alle werken en de gedeelde gegevens (formaat, oplage) staan in [`js/works.js`](js/works.js). De galerij, `werk.html` en het veld “Werk” op het contactformulier lezen dat bestand.

Afbeeldingen: `images/mondrian-models-01.jpg` t/m `images/mondrian-models-07.jpg`. Vervang het bestand en laat de naam gelijk, of pas `image` in `works.js` aan.

De huidige jpg’s zijn tijdelijke kleurvlakken, geen weergave van de prenten. Ze zijn opnieuw te maken met:

```bash
python3 scripts/make-placeholders.py
```

Zet `placeholder: false` zodra een echte foto staat. De regel “Tijdelijke afbeelding” verdwijnt dan van dat werk. Als geen enkel werk meer een placeholder is, verdwijnt ook de opmerking op de homepage.

De pagina’s Over en Contact zijn gewone HTML: [`over.html`](over.html) en [`contact.html`](contact.html). De alinea op Over met formaat en oplage wordt bij het laden gevuld vanuit `EDITION` in `works.js`. De overige zinnen op Over pas je in de HTML aan.

## Contactformulier

Het formulier volgt het patroon van de schrijverssite (Formspree, of een vergelijkbare dienst), maar is nog niet gekoppeld. Het endpoint van josvandinther.nl wordt hier niet gebruikt.

1. Maak een formulier aan op [formspree.io](https://formspree.io).
2. Open `contact.html`.
3. Vervang `https://formspree.io/f/REPLACE_ME` door je eigen adres, bijvoorbeeld `https://formspree.io/f/abcdwxyz`.

Velden die meegaan: `name`, `email`, `werk` (optioneel), `message`. Het onderwerp staat in het verborgen veld `_subject`.

Zolang `REPLACE_ME` in het adres staat, verstuurt de site niets. De bezoeker ziet dan een korte melding en kan ook via [josvandinther.nl](https://josvandinther.nl) schrijven.

Formspree toont na een geslaagde verzending een eigen bedankpagina. Wil je op de site blijven, voeg dan in het formulier een verborgen veld toe met een absoluut adres op het eigen domein:

```html
<input type="hidden" name="_next" value="https://dintherius.art/bedankt.html">
```

Die pagina bestaat nog niet; maak hem pas aan als het formulier gekoppeld is.

## Publiceren op Cloudflare

Niet via GitHub Pages. Zelfde patroon als de schrijverssite.

Eenmalig, op een machine met het Cloudflare-account:

```bash
npx wrangler login
npx wrangler deploy
```

`wrangler.jsonc` zet de projectnaam op `dintherius-art` en publiceert deze map als static assets (`"assets": { "directory": "." }`).

Het domein dintherius.art koppelt u daarna zelf in het Cloudflare-dashboard, onder het project dintherius-art, bij Custom domains. Deze repository koppelt het domein niet.
