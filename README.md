# Epigenetics & Cellular Reprogramming

**[Start the interactive course](https://epigenetics.mondiversi.me/)** · [English lessons](https://epigenetics.mondiversi.me/en/) · [Mondiversi](https://www.mondiversi.me/)

Why can a skin cell and a neuron use the same DNA so differently? Follow a strand of DNA from the nucleosome to the nucleus, explore how cells remember their identity and examine the evidence for cellular reprogramming.

[![Epigenetics and cellular reprogramming course](assets/images/social/en/introduction.jpg)](https://epigenetics.mondiversi.me/)

## Explore the course

The introduction and 22 lessons combine diagrams, simulations, case studies and exercises. Start at the beginning or go straight to a question.

| Question | Lesson |
| --- | --- |
| How does DNA fit in the nucleus? | [Histones and nucleosomes](https://epigenetics.mondiversi.me/en/lesson-01-histones-and-nucleosomes.html) |
| What does methylation change? | [DNA methylation](https://epigenetics.mondiversi.me/en/lesson-02-dna-methylation.html) |
| How does a cell keep its identity? | [Gene regulation and cell identity](https://epigenetics.mondiversi.me/en/lesson-11-gene-regulation-and-cell-identity.html) |
| What changes as cells age? | [Epigenetic drift](https://epigenetics.mondiversi.me/en/lesson-13-epigenetic-drift-and-aging.html) |
| How does partial reprogramming work? | [OSK](https://epigenetics.mondiversi.me/en/lesson-14-osk-reprogramming.html) |
| How does genome editing differ from reprogramming? | [The final lesson](https://epigenetics.mondiversi.me/en/lesson-21-genome-editing-and-cell-reprogramming.html) |

Use the share control to link to a specific section. The language folders also contain readable HTML chapters for visitors with JavaScript disabled. Progress is stored locally in the browser.

## Content and maintenance

The interactive entry point is `index.html`. The scripts in `assets/js/` handle navigation, diagrams, exercises and theme selection. Language data lives in `assets/locales/`. When revising a lesson, update both its interactive content and the matching reader pages. Preserve the existing chapter identifiers and section links.

This course is for education. Research hypotheses and experimental interventions require careful interpretation. See the lessons for references, image credits and licensing information. Some attributed photographs load from their original hosts.

## Languages and display

The course detects the browser language, falls back to English and remembers manual selections. Choose automatic, light or dark display mode. Preferences are stored per browser and website.

[English](https://epigenetics.mondiversi.me/en/index.html) · [Italiano](https://epigenetics.mondiversi.me/it/index.html) · [العربية](https://epigenetics.mondiversi.me/ar/index.html) · [Deutsch](https://epigenetics.mondiversi.me/de/index.html) · [Ελληνικά](https://epigenetics.mondiversi.me/el/index.html) · [Español](https://epigenetics.mondiversi.me/es/index.html) · [فارسی](https://epigenetics.mondiversi.me/fa/index.html) · [Français](https://epigenetics.mondiversi.me/fr/index.html) · [עברית](https://epigenetics.mondiversi.me/he/index.html) · [हिन्दी](https://epigenetics.mondiversi.me/hi/index.html) · [Bahasa Indonesia](https://epigenetics.mondiversi.me/id/index.html) · [日本語](https://epigenetics.mondiversi.me/ja/index.html) · [한국어](https://epigenetics.mondiversi.me/ko/index.html) · [Nederlands](https://epigenetics.mondiversi.me/nl/index.html) · [Polski](https://epigenetics.mondiversi.me/pl/index.html) · [Português](https://epigenetics.mondiversi.me/pt/index.html) · [Русский](https://epigenetics.mondiversi.me/ru/index.html) · [Kiswahili](https://epigenetics.mondiversi.me/sw/index.html) · [Türkçe](https://epigenetics.mondiversi.me/tr/index.html) · [简体中文](https://epigenetics.mondiversi.me/zh/index.html)

## Run locally

From the repository root, use Python 3 to check the static files and start a local preview.

```sh
python scripts/check_site.py
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local preview](http://127.0.0.1:8000/). The course uses plain HTML, CSS and JavaScript. No build step is required.

## Publishing

GitHub Pages publishes the root of [`gh-pages`](https://github.com/mondiversi/mondiversi-epigenetics/tree/gh-pages). Each push to this branch updates the live course. Track the deployment under [Actions](https://github.com/mondiversi/mondiversi-epigenetics/actions).

For changes made on `main`, check the course locally and publish the reviewed commit with a fast-forward push.

```sh
git switch main
git pull --ff-only
python scripts/check_site.py
git push origin main:gh-pages
```

If the branches have diverged, review and merge the changes before publishing. The `.nojekyll` file preserves the static layout. When moving the site, update canonical URLs, language alternates, social previews, sitemap entries and sharing links together.

Course by [Mondiversi](https://www.mondiversi.me/). Original contributors retain their respective rights.
