<a name="top"></a>

# My Digital CV

A professional **online CV** for **Muhammad Haseeb** — Software Engineer (L4) — built on the
**BootstrapMade "Style"** template (Bootstrap 5.3.7), hosted on **GitHub Pages** at
[haseeb-mhr.github.io](https://haseeb-mhr.github.io/).

---

## 📄 About

A single-page digital resume that mirrors the content of my PDF CVs:

- **Hero** — job grade, headline, profile summary, and animated experience counters
- **About** — profile, accomplishments timeline, and three focus areas (Golang, .NET, SDK/codegen)
- **Skills** — Go, Python, C#/ASP.NET Core, SDK & code generation, architecture, cloud & DevOps,
  databases, APIs, tooling
- **Resume** — work experience (APIMatic.io, Alachisoft (Diyatech)), early experience /
  internships (Elixir Technologies, 6-Di eLogic Solutions (NIC)), education, and languages
- **Projects** — paid, final year, and semester projects (2017–2021) with full detail
- **Download CV** — general, Golang-focused, and .NET-focused PDFs
- **Contact** — email, phone, location, and social links

## 📥 CV versions

| Version | File |
|---|---|
| General | [`CV_M_Haseeb.pdf`](CV_M_Haseeb.pdf) |
| Golang | [`Go_CV_Haseeb.pdf`](Go_CV_Haseeb.pdf) |
| .NET | [`DotNET_CV_Haseeb.pdf`](DotNET_CV_Haseeb.pdf) |

> The .NET CV is stored as `DotNET_CV_Haseeb.pdf` rather than `.NET_CV_Haseeb.pdf` — files whose
> names begin with a dot are not published by GitHub Pages.

## 🗂 Structure

```
index.html                     # the full profile — the landing page
general/index.html             # tailored CV: general
golang/index.html              # tailored CV: Golang
csharp/index.html              # tailored CV: .NET / C#
assets/css/main.css            # BootstrapMade "Style" template stylesheet (kept pristine)
assets/css/custom.css          # site-specific adaptations of the template
assets/js/main.js              # template JS: nav, scrollspy, AOS/typed/counter init
assets/js/cv.js                # site JS: footer year, evergreen durations, AOS fallback
assets/vendor/bootstrap/       # Bootstrap 5.3.7
assets/vendor/bootstrap-icons/ # Bootstrap Icons
assets/vendor/aos/             # scroll animations
assets/vendor/purecounter/     # hero stat counters
assets/vendor/typed.js/        # hero headline typing effect
assets/vendor/glightbox/       # required unconditionally by main.js
assets/img/                    # favicons, logo, avatar placeholder, hero background
*.pdf                          # downloadable CV versions
.nojekyll                      # serve files as-is, no Jekyll processing
```

Only the vendor libraries this page actually uses are kept. `main.js` also has code paths for
Isotope, Swiper and Waypoints, but those are guarded on markup (`.isotope-layout`,
`.init-swiper`, `.skills-animation`) that this page does not use, so those libraries are not
shipped. **If you add any of that markup, add the matching library back** or `main.js` will throw.

### Keeping `main.css` pristine

`assets/css/main.css` is the template's stylesheet, unmodified, so it can be replaced wholesale on
a template update. Every site-specific rule lives in `assets/css/custom.css`, which loads after it.
Three kinds of rule live there: slots this CV needs that the template has no class for
(`.hero-eyebrow`, `.hero-summary`, `.hero-monogram`, `.cv-switch`), template treatments re-scoped
because the block they were written for is unused here (`.skill-badge`, which the template scopes
under `.skills-summary`), and **responsive corrections** — the template was written around short
labels, so its breakpoints do not cope with paragraphs and long date ranges. In particular it pins
About's focus cards to `max-width: 30%` at every width, which turns them into three unreadable
one-word columns on a phone.

## 📑 The three tailored CV pages

Each PDF has a matching page at a clean URL, so a CV can be shared as a link rather than a
download:

| Version | Page | PDF |
|---|---|---|
| General | [`/general/`](general/) | `CV_M_Haseeb.pdf` |
| Golang | [`/golang/`](golang/) | `Go_CV_Haseeb.pdf` |
| .NET / C# | [`/csharp/`](csharp/) | `DotNET_CV_Haseeb.pdf` |

The `#cv` section on the main page links to all three (**Read Online** / **PDF**), and each page
carries a switcher to the other two plus a link back to the full profile — in the hero and in the
nav panel.

**These pages render their own PDF's content, not the main page's.** The three CVs genuinely differ
in role label, profile summary, skills, APIMatic bullets, and accomplishments; only Alachisoft,
early experience, education, projects, and languages are shared. The main `index.html` is the
superset profile and is deliberately richer than any single PDF. If you revise a PDF, revise the
matching page — they are not generated from each other.

Child pages resolve assets with `../`, and rely on `.nojekyll` + directory `index.html` for the
clean URLs. They do not load `typed.js` (no `.typed` element on them).

## ⏳ Evergreen durations

Tenure and experience counts are not hard-coded. Any element that states a number of years carries
`data-years-since="YYYY-MM"` and is recomputed by `cv.js` on load:

```html
<span data-years-since="2020-08">6</span> years of experience
<span class="purecounter" data-purecounter-end="4" data-years-since="2022-06">4</span>
```

`data-format` accepts `plus` (`4+`), `years-plus` (`4 years+`), or is omitted for a bare number.
The value written in the markup is the one that was correct at authoring time and stands in if the
script never runs. **Career start: 2020-08. APIMatic start: 2022-06.** Update those two dates only
if the underlying facts change — never the rendered numbers.

`cv.js` loads *before* `main.js` on purpose: `main.js` constructs PureCounter as it runs, and
PureCounter reads `data-purecounter-end` at that moment. Two related gotchas:

- A trailing `+` cannot live inside a `.purecounter` span — PureCounter overwrites the span's text
  as it animates. It sits in a sibling `.stat-plus` instead.
- A decimal end value renders as `337`, not `3.37`, so the CGPA is a static `.stat-static` span.

## 🎬 The AOS caveat

Every section carries `data-aos`, and AOS holds those elements at `opacity: 0` until it reveals
them — so if AOS is blocked or fails, the page renders **blank**. Two fallbacks cover that:

- a `<noscript>` block in the head, for scripting disabled entirely;
- a check in `cv.js` that strips `data-aos` from anything still uninitialised 1.5s after load.

Keep both if you touch the head or `cv.js`.

## 🛠 Running locally

No build step — open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
# then browse to http://localhost:8000
```

## ✏️ Updating

All CV content is plain HTML. The main page is grouped by section (`#hero`, `#about`, `#skills`,
`#resume`, `#projects`, `#cv`, `#contact`); the tailored pages use (`#hero`, `#accomplishments`,
`#skills`, `#resume`, `#projects`, `#contact`). Edit the relevant block, and replace the matching
PDF in the repo root when a CV is revised. The `Person` JSON-LD block at the foot of `index.html`
duplicates a few facts (job title, employer, languages, social links) — keep it in step.

Shared blocks (early experience, education, projects, languages, contact) are duplicated across
the four pages by design — it is a static site with no include mechanism. Changing one of those
means changing it in all four.

The hero has no photograph: `assets/img/person/icon.jpeg` is a generic avatar placeholder in the
nav, and the hero image slot uses an `MH` monogram. Drop a real headshot in `assets/img/profile/`
and swap `.hero-monogram` for the template's `<img class="hero-main-image">` to use one.

## 📝 Attribution

Built on the [Style](https://bootstrapmade.com/style-bootstrap-portfolio-template/) template by
[BootstrapMade](https://bootstrapmade.com/). The footer credit is required by the
[template licence](https://bootstrapmade.com/license/) unless the pro version is purchased.

---

<p align="right">(<a href="#top">back to top</a>)</p>
