# Launch checklist

Status key: COMPLETE (built and verified), INCOMPLETE (not yet done), BLOCKED (needs Mahamud's information, approval, account or action).

Last checked: 9 December 2026.

| # | Item | Status | Notes |
|---|------|--------|-------|
| 1 | All pages built: Home, GCSE, A level, About, Pricing and booking, Contact, Privacy, Terms, 404 | COMPLETE | Generated from shared partials by `build.py`. |
| 2 | Mobile, tablet, laptop and desktop layouts | COMPLETE | Every page checked at 375, 820, 1366 and 1600px wide. No horizontal overflow. |
| 3 | Working navigation and internal links | COMPLETE | 127 links checked, including anchors. None broken. |
| 4 | No console errors or broken assets | COMPLETE | No errors, warnings or failed requests on any page. |
| 5 | Accessibility basics | COMPLETE | axe-core WCAG 2 A/AA scan: no violations. Labels, focus states, skip link, heading order and alt text in place. |
| 6 | SEO metadata | COMPLETE | Unique titles and descriptions, canonical URLs, Open Graph image, sitemap.xml, robots.txt, structured data. |
| 7 | Favicon | INCOMPLETE | Files made (SVG, ICO, Apple touch icon). Needs checking in a real browser tab once the site is on its domain. |
| 8 | No fabricated claims | COMPLETE | Only claims shown: Edexcel A level Maths grade A (June 2026), Year 12 report B3, peer tutoring club. No reviews, statistics or guarantees. |
| 9 | Personal details blurred | COMPLETE | Results statement and Year 12 report: name, school, teachers, candidate numbers, date of birth, attendance blurred. |
| 10 | Lesson prices | BLOCKED | Need hourly prices for GCSE and A level. Set in `public/assets/js/config.js`. Site shows "To be confirmed" until then. |
| 11 | Stripe payments | BLOCKED | Needs a Stripe account and two Payment Links (see README). Pay button is switched off until then. |
| 12 | Contact form delivering to email | BLOCKED | Needs the site deployed on Netlify and form notifications set to mahamudtutors@gmail.com. Then send a test enquiry. Tested locally: validation, error message and success message all work. |
| 13 | Hosting | BLOCKED | Needs a Netlify account connected to the GitHub repo. |
| 14 | Custom domain mathworkedout.co.uk | BLOCKED | Needs DNS set at the domain registrar. Not connected yet. |
| 15 | Privacy policy completed | BLOCKED | 11 highlighted items to confirm (address, ICO number, retention periods, providers). |
| 16 | Terms and conditions completed | BLOCKED | 14 highlighted items to approve (payment timing, cancellation notice, refunds, in-person arrangements). |
| 17 | No builder or AI branding | COMPLETE | None present. |
| 18 | Final QA on the live domain | INCOMPLETE | Repeat checks 2 to 7 and a real test payment once hosting, domain and Stripe are live. |

Recommended but optional: an Enhanced DBS check (parents often ask about this for under-18 tuition), and a free-call booking link (Cal.com or Calendly) in `config.js`.
