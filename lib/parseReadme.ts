import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export type LinkItem = {
  name: string;
  url: string;
  description: string;
};

export type Section = {
  title: string;
  slug: string;
  level: number;
  links: LinkItem[];
  prose: string[];
};

export type ParsedReadme = {
  title: string;
  intro: string;
  sections: Section[];
};

const LINK_LINE = /^-+\s*\[([^\]]+)\]\(([^)]+)\)\s*(?:[-—–:]\s*(.*))?$/;
const HEADING = /^(#{1,6})\s+(.*)$/;
const INLINE_LINK = /\[([^\]]+)\]\(([^)]+)\)/g;

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripInlineLinks(text: string): string {
  return text.replace(INLINE_LINK, "$1").trim();
}

export function parseReadme(markdown: string): ParsedReadme {
  const lines = markdown.split(/\r?\n/);
  let title = "Awesome x402";
  const introLines: string[] = [];
  const sections: Section[] = [];
  let current: Section | null = null;
  let seenTitle = false;

  for (const raw of lines) {
    const line = raw.trimEnd();
    const heading = line.match(HEADING);

    if (heading) {
      const level = heading[1].length;
      const text = heading[2].trim();
      if (level === 1 && !seenTitle) {
        title = text;
        seenTitle = true;
        continue;
      }
      if (level >= 3) {
        current = {
          title: text,
          slug: slugify(text),
          level,
          links: [],
          prose: [],
        };
        sections.push(current);
        continue;
      }
      // h2 (rare) — treat as section
      current = {
        title: text,
        slug: slugify(text),
        level,
        links: [],
        prose: [],
      };
      sections.push(current);
      continue;
    }

    if (!line.trim()) continue;
    if (line.startsWith("![")) continue; // skip images

    const linkMatch = line.match(LINK_LINE);
    if (linkMatch && current) {
      const [, name, url, description = ""] = linkMatch;
      current.links.push({
        name: name.trim(),
        url: url.trim(),
        description: stripInlineLinks(description),
      });
      continue;
    }

    if (current) {
      current.prose.push(line.trim());
    } else if (seenTitle) {
      introLines.push(line.trim());
    }
  }

  return {
    title,
    intro: introLines.join(" ").trim(),
    sections,
  };
}

export function loadReadme(): ParsedReadme {
  const path = resolve(process.cwd(), "README.md");
  const markdown = readFileSync(path, "utf8");
  return parseReadme(markdown);
}
