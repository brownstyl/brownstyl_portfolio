# BrownStyl — Personal Portfolio

Portfolio for **Gabriel Odeh Onyedikachi** — a backend-focused software developer in Nigeria, building with Go and Python and exploring practical AI systems.

## Status

Not deployed yet. Runs as a static site with no build step.

## Sections

- Hero — positioning, availability, CV download
- About — background and focus
- Skills — backend, frontend, databases, tools, and currently-learning items
- Experience & Education — repair work, leadership, and education timeline
- Projects — six projects with role, stack, repository links, and demo status
- Contact — email, GitHub, LinkedIn, CV

## Tech

- HTML5
- CSS3 — custom properties, light/dark theme, responsive layout, reduced-motion support
- Vanilla JavaScript — theme toggle, mobile navigation, scroll-spy, scroll progress, reveal-on-scroll, back-to-top
- Google Fonts — Sora (headings), Inter (body)
- Devicon — technology icons

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
# Python
python -m http.server 8000

# or Node
npx serve .
```

Then visit `http://localhost:8000`.

## CV

Place the final PDF at:

```
assets/cv/Gabriel-Odeh-CV.pdf
```

Both the hero and contact section link to that path.

## Projects

- [Offline AI (SMS Query)](https://github.com/brownstyl/offline_ai) — Go gateway + Python engine for SMS question answering
- [Association Log (MeetingRecord)](https://github.com/brownstyl/association_logs) — meeting records for Nigerian associations (in development)
- [Grievance (Still With Me)](https://github.com/brownstyl/grievance) — grief-support application (in development)
- [CampusFlow](https://github.com/beze-123/campusflow) — Python CLI ticket manager (group project, contributor)
- [ASCII Art](https://github.com/brownstyl/ascii-art) — Go CLI banner renderer
- [Go-Reloaded](https://github.com/brownstyl/go-reloaded) — Go CLI text sanitizer

## Deploy

This is a static site. On GitHub Pages, serve from the repository root (`main` branch, `/` folder). After deploying, update:

- `index.html` — Open Graph `og:image` with an absolute URL
- JSON-LD — add the public `url`
- Add a canonical link
