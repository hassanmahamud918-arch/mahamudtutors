# Mahamud Tutors website

Static site for GCSE and A level Mathematics tuition. Plain HTML, one CSS file and a small vanilla JavaScript file. No build step and no dependencies.

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from disk works, but browsers block the self-hosted fonts over `file://`.

## Structure

- `index.html` homepage
- `assets/css/styles.css` design tokens and components
- `assets/js/main.js` mobile menu and header state
- `assets/fonts/` Inter and Source Serif 4 (SIL Open Font License)
- `assets/img/` brand mark and the results statement (personal details blurred)

## Placeholders

Anything wrapped in `<span class="ph">` is information still needed from the owner. It is highlighted in yellow on purpose and must all be replaced before launch:

```
grep -n 'class="ph"' *.html
```

## Build stages

1. Design system and homepage (this branch)
2. GCSE, A level, About and Pricing pages
3. Contact form, Privacy policy, Terms and conditions, 404
4. Full QA across devices
5. Launch checklist
