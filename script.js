const NOTE_INDEX = [
  {
    slug: "markdown-knowledge-map",
    title: "Markdown Knowledge Map",
    topic: "Knowledge Systems",
    file: "content/notes/markdown-knowledge-map.md",
  },
  {
    slug: "graph-search",
    title: "Graph Search As A Planning Tool",
    topic: "Algorithms",
    file: "content/notes/graph-search.md",
  },
  {
    slug: "linear-algebra",
    title: "Linear Algebra Notes",
    topic: "Mathematics",
    file: "content/notes/linear-algebra.md",
  },
  {
    slug: "systems-notes",
    title: "Computer Systems Field Notes",
    topic: "Systems",
    file: "content/notes/systems-notes.md",
  },
];

const escapeHtml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

function setupNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  const currentPage = document.body.dataset.page;

  document.querySelectorAll(".site-nav a").forEach((link) => {
    const pageName = link.getAttribute("href").replace(".html", "") || "home";
    const normalized = pageName === "index" ? "home" : pageName;

    if (normalized === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function parseFrontmatter(markdown) {
  if (!markdown.startsWith("---")) {
    return { metadata: {}, body: markdown };
  }

  const closing = markdown.indexOf("\n---", 3);

  if (closing === -1) {
    return { metadata: {}, body: markdown };
  }

  const rawMetadata = markdown.slice(3, closing).trim();
  const body = markdown.slice(closing + 4).trim();
  const metadata = {};

  rawMetadata.split("\n").forEach((line) => {
    const separator = line.indexOf(":");

    if (separator === -1) {
      return;
    }

    const key = line.slice(0, separator).trim();
    const value = line.slice(separator + 1).trim();
    metadata[key] = value;
  });

  return { metadata, body };
}

function renderInlineMarkdown(text) {
  return escapeHtml(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>")
    .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, (_match, slug, label) => {
      const normalizedSlug = slug.trim().toLowerCase().replace(/\s+/g, "-");
      return `<a href="notes.html?note=${normalizedSlug}">${escapeHtml(label.trim())}</a>`;
    })
    .replace(/\[\[([^\]]+)\]\]/g, (_match, slug) => {
      const label = slug.trim();
      const normalizedSlug = label.toLowerCase().replace(/\s+/g, "-");
      return `<a href="notes.html?note=${normalizedSlug}">${escapeHtml(label)}</a>`;
    })
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function renderMarkdown(markdown) {
  const { metadata, body } = parseFrontmatter(markdown);
  const lines = body.split("\n");
  const html = [];
  let inList = false;
  let inCode = false;
  let codeLines = [];
  let inCallout = false;
  let calloutLines = [];
  let calloutTitle = "Note";

  const closeList = () => {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  };

  const closeCallout = () => {
    if (inCallout) {
      html.push(`<aside class="callout"><p class="callout-title">${calloutTitle}</p>${calloutLines.join("")}</aside>`);
      inCallout = false;
      calloutLines = [];
      calloutTitle = "Note";
    }
  };

  lines.forEach((line) => {
    if (line.startsWith("```")) {
      if (inCode) {
        html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        codeLines = [];
        inCode = false;
      } else {
        closeList();
        closeCallout();
        inCode = true;
      }
      return;
    }

    if (inCode) {
      codeLines.push(line);
      return;
    }

    const calloutMatch = line.match(/^>\s*\[!(\w+)\]\s*(.*)$/);
    if (calloutMatch) {
      closeList();
      closeCallout();
      inCallout = true;
      calloutTitle = calloutMatch[2] || calloutMatch[1];
      return;
    }

    if (inCallout && line.startsWith(">")) {
      const content = line.replace(/^>\s?/, "");
      if (content.trim()) {
        calloutLines.push(`<p>${renderInlineMarkdown(content)}</p>`);
      }
      return;
    }

    if (inCallout) {
      closeCallout();
    }

    if (!line.trim()) {
      closeList();
      return;
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html.push(`<h${level}>${renderInlineMarkdown(heading[2])}</h${level}>`);
      return;
    }

    const listItem = line.match(/^[-*]\s+(.+)$/);
    if (listItem) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`<li>${renderInlineMarkdown(listItem[1])}</li>`);
      return;
    }

    closeList();
    html.push(`<p>${renderInlineMarkdown(line)}</p>`);
  });

  closeList();
  closeCallout();

  const metaHtml = Object.entries(metadata)
    .filter(([key]) => key !== "title")
    .map(([key, value]) => `<span>${escapeHtml(key)}: ${escapeHtml(value)}</span>`)
    .join("");

  return `${metaHtml ? `<div class="note-meta">${metaHtml}</div>` : ""}${html.join("")}`;
}

function buildNotesIndex(activeSlug) {
  const container = document.querySelector("#notes-list");

  if (!container) {
    return;
  }

  const grouped = NOTE_INDEX.reduce((groups, note) => {
    groups[note.topic] = groups[note.topic] || [];
    groups[note.topic].push(note);
    return groups;
  }, {});

  container.innerHTML = Object.entries(grouped)
    .map(([topic, notes]) => {
      const links = notes
        .map(
          (note) =>
            `<a class="note-link" href="notes.html?note=${note.slug}" aria-current="${note.slug === activeSlug}">${note.title}</a>`,
        )
        .join("");

      return `<section class="note-group"><h2>${topic}</h2>${links}</section>`;
    })
    .join("");
}

async function loadNote() {
  const viewer = document.querySelector("#note-viewer");

  if (!viewer) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const slug = params.get("note") || NOTE_INDEX[0].slug;
  const note = NOTE_INDEX.find((item) => item.slug === slug);

  buildNotesIndex(slug);

  if (!note) {
    viewer.innerHTML = `<h1>Note not found</h1><p class="missing-note">There is no public note for <code>${escapeHtml(slug)}</code> yet.</p>`;
    return;
  }

  try {
    const response = await fetch(note.file);

    if (!response.ok) {
      throw new Error(`Unable to load ${note.file}`);
    }

    const markdown = await response.text();
    viewer.innerHTML = renderMarkdown(markdown);
  } catch (error) {
    viewer.innerHTML = `<h1>${escapeHtml(note.title)}</h1><p class="missing-note">This note could not be loaded. Preview the site through a local server or check that the Markdown file exists.</p>`;
  }
}

setupNavigation();
loadNote();
