# Brownstyl — Developer Portfolio

A responsive portfolio for **Gabriel Odeh Onyedikachi**, a software developer in Nigeria focused on backend systems and practical AI.

## Overview

The site presents Gabriel's background, skills, experience, and projects. It is built with plain HTML, CSS, and JavaScript and requires no build step. Google Fonts and Devicon are loaded from external CDNs.

## Projects

- [Offline AI (SMS Query)](https://github.com/brownstyl/offline_ai) — SMS question-answering prototype using Go and Python.
- [Association Log (MeetingRecord)](https://github.com/brownstyl/association_logs) — meeting, attendance, and contribution records for Nigerian associations; in development.
- [Grievance (Still With Me)](https://github.com/brownstyl/grievance) — grief-support application; in development.
- [CampusFlow](https://github.com/beze-123/campusflow) — Python CLI ticket manager; group project.
- [ASCII-Art](https://github.com/brownstyl/ascii-art) — Go command-line banner renderer.
- [Go-Reloaded](https://github.com/brownstyl/go-reloaded) — Go command-line text processor.

## Run locally

From the repository root, start a local web server:

```sh
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. You can also open `index.html` directly, but a local server more closely matches deployment.

## Project structure

```text
index.html                  Page content and metadata
css/style.css               Layout, responsive styles, and themes
js/main.js                  Navigation and page interactions
assets/images/              Portrait and social preview image
assets/cv/                  Downloadable CV
```

Update the page copy and project details in `index.html`. The social preview image should remain 1200 × 630 pixels and match the URL in the Open Graph and Twitter metadata.

## Deployment

GitHub Pages is not currently published. To deploy, open the repository's **Settings → Pages**, choose **Deploy from a branch**, and select `main` with the root (`/`) folder. The expected site address is `https://brownstyl.github.io/my_portfolio/`.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).
