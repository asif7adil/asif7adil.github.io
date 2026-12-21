# asif7adil.github.io

The academic website of Asif Adil, PhD. Live at **https://asif7adil.github.io**

You can update everything from the GitHub website. You do not need to install anything or write code.

## How updating works

1. Open the file you want to change (see the table below).
2. Click the **pencil icon** at the top right of the file.
3. Make the change, then click **Commit changes**.
4. Wait about two minutes. The live site and the CV PDF rebuild themselves.

To see whether it worked, open the **Actions** tab. A green tick means the change is live. A red cross means something needs fixing, and **the old version of the site stays online** until you fix it.

| I want to change… | Edit this file |
|---|---|
| Name, title, affiliation, email, links, mission statement | `content/profile/profile.yaml` |
| Biography | `content/profile/bio.md` |
| Photograph | `content/profile/photo.jpg` |
| Publications and preprints | `content/publications/publications.yaml` |
| News | `content/news/news.yaml` |
| CV: education, honors, talks, service, funding | `content/cv/cv.yaml` |
| Research themes | `content/research/*.md` |
| Software and data | `content/projects/*.md` |
| Teaching and mentoring | `content/teaching/` |

Blank entries to copy are in [`content/_templates`](content/_templates).

## Step by step

### Add a publication
1. Copy the block in `content/_templates/publication.yaml`.
2. Paste it into `content/publications/publications.yaml`, fill it in, and delete optional lines you do not need.
3. Commit.

It then appears on the Publications page, the CV page, the CV PDF and any matching research theme. BibTeX is created for you. Set `featured: true` to show it on the home page. Your name is made bold automatically, provided it is written exactly as in `profile.yaml`.

When a **preprint** is published, add the paper as a new entry and add `published_as: id-of-the-paper` to the preprint. The CV then lists only the published version.

### Add a news item
Copy the block in `content/_templates/news.yaml` into `content/news/news.yaml`. Order does not matter, because the site sorts by date. The home page shows the four most recent.

### Update the CV
Edit `content/cv/cv.yaml` and change `last_updated`. Sections left as `[]` are hidden. When you add the first item, delete the `[]`:

```yaml
invited_talks:
  - title: Title of the talk
    place: Department, University
    dates: "2027"
```

The PDF is rebuilt on every update. To use your own PDF instead, upload it as `public/files/Asif-Adil-CV.pdf` and set `cv_pdf_automatic: false` in `profile.yaml`.

> This repository is public. Never add a home address, phone number, immigration details, referee contacts or unpublished grant information.

### Change the photograph
In `content/profile`, choose **Add file → Upload files** and upload a new picture named exactly `photo.jpg`. A portrait crop (4:5), at least 800 pixels wide, works best. Resizing is automatic.

### Change the biography
Edit `content/profile/bio.md`. Leave a blank line between paragraphs.

### Add a research project or software
In `content/projects`, choose **Add file → Create new file**, name it for example `my-tool.md`, and paste in `content/_templates/project.md`.

### Update your institutional affiliation
Change `role`, `department`, `institution`, `location`, `institution_url` and `email` in `content/profile/profile.yaml`. Also mention the move in `bio.md`, and add the new post to `appointments` in `content/cv/cv.yaml`.

### Redeploy without changing anything
Open **Actions → Build and deploy → Run workflow**.

## If the build fails

Open the failed run in **Actions** and look for the line starting with ✖. It names the file and the entry, for example:

```
✖ Please fix content/publications/publications.yaml:
  • entry 3 (smith2027cells) year: Invalid input: expected number
```

The usual causes:
- **A colon in a title.** Put the title in quotes: `title: "Part one: part two"`.
- **Indentation.** Use spaces, never tabs, and line up with the entry above.
- **A name in `equal` or `corresponding`** that is not spelled exactly as in `authors`.

To undo a change, open the file, click **History**, and restore the earlier text.

## Maintenance

| When | What |
|---|---|
| After each paper, talk or award | Add the publication or CV entry, and a news item |
| Before each application | Read the CV PDF from start to finish and update `last_updated` |
| Every six months | Click through external links and review the research page |
| Once a year | Update dependencies (below), or leave them. The site keeps working either way |

## For developers

Requires Node 22.23.4 or later.

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # builds the site and the CV PDF into dist/
npm run check    # links, anchors, metadata, privacy
npm update       # yearly dependency update; then build and check
```

- **Framework:** [Astro](https://astro.build), static output, with about 2 KB of JavaScript for the menu, theme and filters.
- **Content checks:** `src/lib/content.ts` and `src/content.config.ts` validate every file.
- **Figures:** drawn as SVG at build time in `src/components/figures`. They are conceptual illustrations, not data.
- **CV PDF:** `scripts/cv-pdf.mjs` prints the CV page with Chrome.
- **Colors and type:** variables at the top of `src/styles/site.css`.
- **Link preview image:** `public/images/social-card.png`, 1200 × 630.
