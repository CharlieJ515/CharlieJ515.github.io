# Portfolio Website Architecture Plan

## Summary

Build a static GitHub Pages portfolio for introducing the owner as a learning-focused developer/student. The site will combine a professional portfolio, academic-style study record, reading archive, project showcase, and public Obsidian-derived notes.

Use an **Editorial Academic** visual direction: clean typography, natural spacing, restrained color, content-first layouts, and small personal details. Avoid generic AI-portfolio patterns such as oversized gradient heroes, vague buzzword copy, repetitive cards, and over-polished template language.

The first implementation should use fake placeholder content instead of asking for real courses, books, notes, or projects.

## Key Changes

- Create a plain static website using HTML, CSS, and minimal vanilla JS.
- Use no framework and no build step for v1.
- Structure the website around Home, Projects, Study, Notes, and About.
- Use fake but realistic placeholder content for courses, books, projects, interests, and notes.

## Markdown And Obsidian Plan

- Store public notes as Markdown files in a website-owned content folder, separate from the private Obsidian vault.
- Use a browser-side Markdown renderer in v1 so GitHub Pages can serve notes without a backend.
- Support standard Markdown, simple `[[wiki links]]`, frontmatter, and basic Obsidian-style callouts.
- Do not depend on `obsidian://` links for public navigation.
- Treat private vault sync/export as a later workflow improvement.

## Design And UX

- Use readable max-width text columns, quiet section dividers, subtle accent color, and restrained motion.
- Keep the home page close to a personal academic/developer profile, not a landing page.
- Provide simple navigation to Projects, Study, Notes, and About.
- Show project status, tools, learning outcomes, and links.
- Show courses/books with category, date/status, takeaway, and related notes.
- Provide a notes index with topic grouping, rendered Markdown, and a graceful missing-note message.

## Development Steps

1. Create this planning document.
2. Create static site foundation.
3. Build visual system.
4. Add placeholder content.
5. Add Markdown note rendering.
6. Prepare GitHub Pages documentation.
7. Polish and verify.

## Test Plan

- Open each page locally and verify navigation, mobile layout, desktop layout, and content readability.
- Test Markdown rendering for headings, lists, code blocks, callouts, wiki links, and missing notes.
- Test GitHub Pages readiness: no backend dependency, no private filesystem paths, relative assets only.

## Assumptions

- Use fake placeholder content until real content is provided.
- Prioritize maintainability over complex visual effects.
- Use plain HTML/CSS/JS, matching `AGENT.md`.
- Use browser-side Markdown rendering for v1.
- Use the Editorial Academic style.
- Do not connect directly to a private Obsidian vault in v1.
