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
index.html                     # the CV page — all content lives here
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
Two kinds of rule live there: slots this CV needs that the template has no class for
(`.hero-eyebrow`, `.hero-summary`, `.hero-monogram`), and template treatments re-scoped because the
block they were written for is unused here (`.skill-badge`, which the template scopes under
`.skills-summary`).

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

All CV content is plain HTML in `index.html`, grouped by section (`#hero`, `#about`, `#skills`,
`#resume`, `#projects`, `#cv`, `#contact`). Edit the relevant block, and replace the matching PDF
in the repo root when a CV is revised. The `Person` JSON-LD block at the foot of `index.html`
duplicates a few facts (job title, employer, languages, social links) — keep it in step.

The hero has no photograph: `assets/img/person/icon.jpeg` is a generic avatar placeholder in the
nav, and the hero image slot uses an `MH` monogram. Drop a real headshot in `assets/img/profile/`
and swap `.hero-monogram` for the template's `<img class="hero-main-image">` to use one.

## 📝 Attribution

Built on the [Style](https://bootstrapmade.com/style-bootstrap-portfolio-template/) template by
[BootstrapMade](https://bootstrapmade.com/). The footer credit is required by the
[template licence](https://bootstrapmade.com/license/) unless the pro version is purchased.

---

<p align="right">(<a href="#top">back to top</a>)</p>
