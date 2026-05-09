"use client";

import { useMemo, useState } from "react";
import type { Section } from "@/lib/parseReadme";
import { LinkCard } from "./LinkCard";

type Props = {
  sections: Section[];
};

export function Directory({ sections }: Props) {
  const [query, setQuery] = useState("");
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return sections
      .filter((s) => (activeSlug ? s.slug === activeSlug : true))
      .map((section) => ({
        ...section,
        links: section.links.filter((link) => {
          if (!normalizedQuery) return true;
          const haystack = `${link.name} ${link.description} ${section.title}`.toLowerCase();
          return haystack.includes(normalizedQuery);
        }),
      }))
      .filter((section) => section.links.length > 0);
  }, [sections, normalizedQuery, activeSlug]);

  const totalMatches = filtered.reduce((n, s) => n + s.links.length, 0);

  return (
    <div>
      <div className="sticky top-0 z-10 -mx-6 mb-6 border-b border-[var(--border)] bg-[var(--bg)]/80 px-6 py-4 backdrop-blur">
        <label htmlFor="directory-search" className="sr-only">
          Search the directory
        </label>
        <input
          id="directory-search"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search links, descriptions, sections…"
          className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] px-4 py-3 text-base text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
        />

        <div className="mt-3 flex flex-wrap gap-2">
          <FilterChip
            label="All"
            active={activeSlug === null}
            onClick={() => setActiveSlug(null)}
          />
          {sections.map((section) => (
            <FilterChip
              key={section.slug}
              label={section.title}
              active={activeSlug === section.slug}
              onClick={() =>
                setActiveSlug((prev) =>
                  prev === section.slug ? null : section.slug,
                )
              }
            />
          ))}
        </div>

        {normalizedQuery || activeSlug ? (
          <div className="mt-2 text-sm text-[var(--text-muted)]">
            {totalMatches} result{totalMatches === 1 ? "" : "s"}
          </div>
        ) : null}
      </div>

      {filtered.length === 0 ? (
        <p className="py-12 text-center text-[var(--text-muted)]">
          No matches. Try a different search term.
        </p>
      ) : (
        filtered.map((section) => (
          <section
            id={section.slug}
            key={section.slug}
            className="mb-10 scroll-mt-32"
          >
            <h2 className="mb-4 text-xl font-semibold tracking-tight">
              {section.title}
              <span className="ml-2 text-sm font-normal text-[var(--text-muted)]">
                {section.links.length}
              </span>
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {section.links.map((link) => (
                <LinkCard
                  key={`${section.slug}-${link.url}`}
                  link={link}
                  query={normalizedQuery}
                />
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-sm transition-colors ${
        active
          ? "border-[var(--accent)] bg-[var(--accent)] text-white"
          : "border-[var(--border)] bg-[var(--bg-elev)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
      }`}
    >
      {label}
    </button>
  );
}
