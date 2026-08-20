<a name="top"></a>

# My Digital CV

A professional **online CV** for **Muhammad Haseeb** — Software Engineer (L4) — built with
**HTML, Bootstrap 5.3, and Bootstrap Icons**, and hosted on **GitHub Pages** at
[haseeb-mhr.github.io](https://haseeb-mhr.github.io/).

---

## 📄 About

A single-page digital resume that mirrors the content of my PDF CVs:

- **Profile summary** — Golang, Python, and .NET focus areas
- **Accomplishments** — enterprise SDK delivery, Go/Python language ownership, cross-cloud
  automation, CI/CD, MCP servers
- **Skills** — Go, Python, C#/ASP.NET Core, SDK & code generation, architecture, cloud & DevOps,
  databases, APIs, tooling
- **Work experience** — APIMatic.io (L4) and Alachisoft (Diyatech) (SD1)
- **Early experience / internships** — Elixir Technologies and 6-Di eLogic Solutions (NIC)
- **Projects** — paid, final year, and semester projects (2017–2021) with full detail
- **Education & languages** — BSCS, Air University (CGPA 3.37)
- **Downloadable CVs** — general, Golang-focused, and .NET-focused PDFs
- **Contact & social links**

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
index.html                    # the CV page — all content lives here
assets/css/cv.css             # page styles (light + dark theme)
assets/js/cv.js               # theme toggle, back-to-top, nav behaviour, evergreen durations
assets/vendor/bootstrap/      # Bootstrap 5.3.7
assets/vendor/bootstrap-icons/# Bootstrap Icons 1.13.1
assets/img/                   # favicons, logo, profile photos
*.pdf                         # downloadable CV versions
.nojekyll                     # serve files as-is, no Jekyll processing
```

The repo started from a BootstrapMade template. Every unused template artefact — the
`portfolio-details` / `service-details` / `starter-page` pages, the `forms/` PHP mailer,
`main.css` / `main.js`, the `scss/` sources, and the nine unused vendor libraries (AOS,
GLightbox, Isotope, Swiper, Typed.js, …) — has been removed. Only Bootstrap and Bootstrap
Icons remain.

## ⏳ Evergreen durations

Tenure and experience counts are not hard-coded. Any element that states a number of years
carries a `data-years-since="YYYY-MM"` attribute and is recomputed by `cv.js` on load:

```html
<span data-years-since="2020-08">6</span> years of experience
<div class="stat-value" data-years-since="2022-06" data-format="plus">4+</div>
```

`data-format` accepts `plus` (`4+`), `years-plus` (`4 years+`), or is omitted for a bare number.
The value written in the markup is the one that was correct at authoring time and stands in if
the script never runs. **Career start: 2020-08. APIMatic start: 2022-06.** Update those two dates
only if the underlying facts change — never the rendered numbers.

## 🛠 Running locally

No build step — open `index.html` directly, or serve the folder:

```bash
python -m http.server 8000
# then browse to http://localhost:8000
```

## ✏️ Updating

All CV content is plain HTML in `index.html`, grouped by section (`#about`, `#accomplishments`,
`#skills`, `#experience`, `#early-experience`, `#projects`, `#education`, `#cv`, `#contact`).
Edit the relevant block, and replace the matching PDF in the repo root when a CV is revised.
The `Person` JSON-LD block at the foot of `index.html` duplicates a few facts (job title,
employer, languages, social links) — keep it in step with the page.

---

<p align="right">(<a href="#top">back to top</a>)</p>
