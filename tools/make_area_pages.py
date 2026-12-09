#!/usr/bin/env python3
"""Generate the local area pages in src/pages/ (run, then python3 build.py)."""
import json
from pathlib import Path

PAGES = Path(__file__).resolve().parent.parent / "src" / "pages"

AREAS = [
    {"slug": "hounslow", "name": "Hounslow", "borough": "the London Borough of Hounslow",
     "near": ["Isleworth", "Heston", "Feltham", "Brentford"],
     "intro": "Looking for an affordable maths tutor in Hounslow? I teach one-to-one GCSE and A level maths for £20 an hour, in person at a public library in Hounslow where I&rsquo;m available, or online.",
     "angle": "Evening and weekend slots are available, and online lessons save travelling altogether when the week is busy."},
    {"slug": "southall", "name": "Southall", "borough": "the London Borough of Ealing",
     "near": ["Hayes", "Norwood Green", "Hanwell", "Greenford"],
     "intro": "Looking for an affordable maths tutor in Southall? I teach one-to-one GCSE and A level maths for £20 an hour, in person at a public library in Southall where I&rsquo;m available, or online.",
     "angle": "Students in Southall can choose in-person lessons at a local library or online lessons, whichever fits the week better."},
    {"slug": "hayes", "name": "Hayes", "borough": "the London Borough of Hillingdon",
     "near": ["Southall", "Yeading", "Harlington", "Hillingdon"],
     "intro": "Looking for an affordable maths tutor in Hayes? I teach one-to-one GCSE and A level maths for £20 an hour, in person at a public library in Hayes where I&rsquo;m available, or online.",
     "angle": "If an in-person slot in Hayes is hard to match, the same lessons run online with a shared whiteboard, so nothing is lost."},
    {"slug": "ealing", "name": "Ealing", "borough": "the London Borough of Ealing",
     "near": ["West Ealing", "Hanwell", "Acton", "Greenford"],
     "intro": "Looking for an affordable maths tutor in Ealing? I teach one-to-one GCSE and A level maths for £20 an hour, in person at a public library in Ealing where I&rsquo;m available, or online.",
     "angle": "Every lesson follows the Edexcel specification and its past papers, so the time goes on exactly what is assessed."},
]

TEMPLATE = """<!--
{meta}
-->
  <main id="main">
    <section class="page-head squared-dark on-dark">
      <div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a> / Maths tutor in {name}</nav>
        <h1>Maths tutor in {name}</h1>
        <p class="lead">{intro}</p>
        <div class="btns">
          <a class="btn btn--coral" href="contact.html?type=call" data-free-call>Book a free call</a>
          <a class="btn btn--line" href="book.html">See prices</a>
        </div>
      </div>
    </section>

    <section class="band" aria-labelledby="what-title">
      <div class="wrap cols">
        <div class="prose">
          <h2 id="what-title">GCSE and A level maths, one to one</h2>
          <p>I&rsquo;m Mahamud. I sat Edexcel A level Maths in June 2026 and got an A, after a Year 12 report that had me at a B. I know where students get stuck, because I got stuck too.</p>
          <p>{angle}</p>
          <ul>
            <li><strong>GCSE Maths</strong> (Edexcel 1MA1), Foundation and Higher</li>
            <li><strong>A level Maths</strong> (Edexcel 9MA0), Pure, Statistics and Mechanics</li>
            <li>One-hour lessons for <strong>£20</strong>, the same price for both levels</li>
            <li>A free introductory call before anything is booked</li>
          </ul>
        </div>
        <div class="area-card">
          <h2>Lessons in {name}</h2>
          <dl>
            <div><dt>Where</dt><dd>A public library in {name}, or online</dd></div>
            <div><dt>Area</dt><dd>{name}, in {borough}</dd></div>
            <div><dt>Also near</dt><dd>{near}</dd></div>
            <div><dt>Price</dt><dd>£20 per hour</dd></div>
            <div><dt>Reply time</dt><dd>Within one to three days</dd></div>
          </dl>
          <a class="btn btn--dark btn--block" href="book.html">Book a session</a>
        </div>
      </div>
    </section>

    <section class="band band--mist" aria-labelledby="faq-title">
      <div class="wrap prose">
        <h2 id="faq-title">Common questions about lessons in {name}</h2>
        <h3>How much does a maths tutor in {name} cost with you?</h3>
        <p>£20 for a one-hour lesson, for GCSE or A level. There are no joining fees, and the first call is free.</p>
        <h3>Do you come to our house?</h3>
        <p>In-person lessons take place at a public library, where the student is in view of other people. This keeps lessons safe and focused. Online lessons are available everywhere.</p>
        <h3>Which areas near {name} do you cover?</h3>
        <p>As well as {name}, lessons are open to students in {near_sentence}, and across West London. See all areas: {others}.</p>
      </div>
    </section>

    <section class="band band--coral">
      <div class="wrap closing">
        <div>
          <h2>Start with a free call</h2>
          <p>Tell me the student&rsquo;s year group and what they find hard. I&rsquo;ll reply within one to three days.</p>
        </div>
        <div class="btns">
          <a class="btn btn--dark" href="contact.html?type=call" data-free-call>Book a free call</a>
          <a class="btn btn--line" href="book.html">See prices</a>
        </div>
      </div>
    </section>
  </main>
"""

for a in AREAS:
    others = ", ".join(f'<a href="maths-tutor-{o["slug"]}.html">{o["name"]}</a>' for o in AREAS if o is not a)
    near = ", ".join(a["near"])
    near_sentence = ", ".join(a["near"][:-1]) + " and " + a["near"][-1]
    meta = {
        "title": f"Maths Tutor in {a['name']} | GCSE & A Level, £20 an Hour | Maths Worked Out",
        "description": f"Affordable one-to-one GCSE and A level maths tutor in {a['name']}, West London. Edexcel specialist, £20 an hour, in person at a local library or online. Free first call.",
        "nav": "",
    }
    html = TEMPLATE.format(meta=json.dumps(meta, indent=2, ensure_ascii=False), name=a["name"], intro=a["intro"],
                           angle=a["angle"], borough=a["borough"], near=near, near_sentence=near_sentence, others=others)
    (PAGES / f"maths-tutor-{a['slug']}.html").write_text(html, encoding="utf-8")
    print("wrote", a["slug"])
