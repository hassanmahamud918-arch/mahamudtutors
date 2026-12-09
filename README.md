# Maths Worked Out

Website for Mahamud's GCSE and A level maths tuition (mathsworkedout.co.uk).

Plain HTML, one stylesheet and two small JavaScript files. Fonts are self-hosted (Archivo, STIX Two Text and Caveat, all under the SIL Open Font License). No framework, no npm packages, nothing to install.

## Folders

- `public/` is the finished website. Deploy this folder.
- `src/pages/` holds the content of each page.
- `src/partials/` holds the shared `<head>`, header and footer.
- `build.py` combines the two into `public/`.

## Editing

1. Edit a page in `src/pages/` (or the header and footer in `src/partials/`).
2. Run `python3 build.py`.
3. Preview with `cd public && python3 -m http.server 8000`, then open http://localhost:8000.

Styles are in `public/assets/css/styles.css` and behaviour in `public/assets/js/main.js`. Edit those directly.

## Prices, payments and the free call

All of these are switched on in one file: `public/assets/js/config.js`.

- **Prices:** `prices.gcse` and `prices.alevel` are the hourly price in pounds (currently 20 for both). Every price on the site updates from these.
- **Stripe payments:** `paymentLinks` holds the two Stripe Payment Links (GCSE and A level). Both links should have "Let customers adjust quantity" turned on so people can buy several lessons. The booking page adds a reference such as `gcse-higher-online-4` (course, tier, format, lessons) which shows on each payment in Stripe. Payment Links are public URLs, so no secret keys go into the website. If a price or link is removed, the Pay button switches itself off and says so.
- **Free call calendar (optional):** paste a Cal.com or Calendly link into `freeCallUrl`. Otherwise "Book a free call" opens the contact form.

## Contact form

The form uses Netlify Forms. When the site is deployed on Netlify, submissions appear in the Netlify dashboard under Forms, and you can turn on email notifications to mahamudtutors@gmail.com (Forms > Settings > Form notifications). On any other host the form shows an honest "could not be sent" message with the email address, so set up Netlify (or change the form's endpoint) before launch.

## Deploying on Netlify

1. Sign in to Netlify with GitHub and import this repository. `netlify.toml` already sets the publish folder to `public`.
2. Add the custom domain mathsworkedout.co.uk under Domain management and follow Netlify's DNS steps at your domain registrar. HTTPS is issued automatically.
3. Submit a test enquiry and check that it arrives.

## Placeholders

Text highlighted in yellow (`class="ph"`) still needs the owner's information or approval. It currently appears only in the privacy policy and the terms. Find it with:

```
grep -n 'class="[^"]*ph' src/pages/*.html
```
