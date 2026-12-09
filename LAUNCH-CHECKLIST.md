# Launch checklist

Status key: COMPLETE (built and verified), INCOMPLETE (not yet done), BLOCKED (needs Mahamud's information, approval, account or action).

Last checked: 9 December 2026.

| # | Item | Status | Notes |
|---|------|--------|-------|
| 1 | All pages built: Home, GCSE, A level, Revision notes, About, Prices and booking, Contact, Privacy, Terms, Thanks, 404 | COMPLETE | Rebuilt 9 December 2026 in cobalt and coral with the equals-sign logo. Generated from shared partials by `build.py`. |
| 2 | Mobile, tablet, laptop and desktop layouts | COMPLETE | Every page checked at mobile, tablet, laptop and desktop widths. No horizontal overflow. |
| 3 | Working navigation and internal links | COMPLETE | 150 links checked, including anchors. None broken. |
| 4 | No console errors or broken assets | COMPLETE | No errors, warnings or failed requests on any page. |
| 5 | Accessibility basics | COMPLETE | axe-core WCAG 2 A/AA scan: no violations. Labels, focus states, skip link, heading order and alt text in place. |
| 6 | SEO metadata | COMPLETE | Unique titles and descriptions, canonical URLs, Open Graph image, sitemap.xml, robots.txt, structured data. |
| 7 | Favicon and social preview | INCOMPLETE | New ∴ icons and Open Graph image made. Check in a real browser tab and a link preview once the site is on its domain. |
| 8 | No fabricated claims | COMPLETE | Only claims shown: Edexcel A level Maths grade A (June 2026), Year 12 report B3, peer tutoring club. No reviews, statistics or guarantees. |
| 9 | Personal details blurred | COMPLETE | Results statement and Year 12 report: name, school, teachers, candidate numbers, date of birth, attendance blurred. |
| 10 | Lesson prices | COMPLETE | £20 per hour for GCSE and A level, set in `public/assets/js/config.js`. |
| 11 | Stripe payments | INCOMPLETE | Both Payment Links are live in `config.js` and the booking page sends people to the right one (tested). Still to do: confirm "Let customers adjust quantity" is on for both links, and make one real payment after launch, then refund it. |
| 12 | Contact form delivering to email | BLOCKED | Needs the site deployed on Netlify and form notifications set to mahamudtutors@gmail.com. Then send a test enquiry. Tested locally: validation, error message and success message all work. |
| 13 | Hosting | BLOCKED | Needs a Netlify account connected to the GitHub repo. |
| 14 | Custom domain mathsworkedout.co.uk | BLOCKED | Needs DNS set at the domain registrar. Not connected yet. |
| 15 | Privacy policy completed | COMPLETE | Filled in 9 December 2026 from Mahamud's answers, including the notes email list. |
| 16 | Terms and conditions completed | COMPLETE | Filled in 9 December 2026: Google Meet, library lessons, 48/24 hour cancellation, lateness rules, 6-week block validity. |
| 17 | No builder or AI branding | COMPLETE | None present. |
| 19 | Revision notes | BLOCKED | Page and email sign-up are live, with placeholders. Needs: which notes exist, topics, prices, a free sample PDF, and a shop to deliver files (Payhip or Gumroad suggested). The privacy policy should also mention the notes email list. |
| 20 | Loading speed | COMPLETE | Lighthouse in Chrome (mobile): 100 for performance, accessibility, best practices and SEO on every main page. |
| 21 | ICO data protection fee | BLOCKED | Not yet paid. Check ico.org.uk and pay if required, then add the registration number to the privacy policy. |
| 18 | Final QA on the live domain | INCOMPLETE | Repeat checks 2 to 7 and a real test payment once hosting, domain and Stripe are live. |

Recommended but optional: an Enhanced DBS check (parents often ask about this for under-18 tuition), and a free-call booking link (Cal.com or Calendly) in `config.js`.
