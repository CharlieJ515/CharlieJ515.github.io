# Portfolio

A static GitHub Pages portfolio for projects, study notes, courses, and reading records.

## Local Preview

Because the notes page loads Markdown files with `fetch`, preview through a local server:

```bash
python3 -m http.server 4173
```

Then open:

```text
http://localhost:4173/
```

## Structure

```text
index.html          Home page
projects.html       Project showcase
study.html          Courses and reading
notes.html          Markdown-backed notes
about.html          Background and contact
styles.css          Shared visual system
script.js           Navigation and Markdown rendering
content/notes/      Public Markdown notes
docs/               Planning documents
```

## GitHub Pages

1. Create a GitHub repository.
2. Push this folder to the repository root.
3. In GitHub, open Settings -> Pages.
4. Set the source to the main branch and repository root.
5. Wait for GitHub Pages to publish the site.

## Obsidian Workflow

Keep the private Obsidian vault separate. Copy or export selected public notes into `content/notes/`, then link them from `notes.html` by adding an entry to `NOTE_INDEX` in `script.js`.
