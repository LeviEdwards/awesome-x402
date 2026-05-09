import type { LinkItem } from "@/lib/parseReadme";

type Props = {
  link: LinkItem;
  query: string;
};

function hostFromUrl(url: string): string {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function highlight(text: string, query: string) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query);
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark className="rounded bg-[var(--accent)]/30 px-0.5 text-inherit">
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export function LinkCard({ link, query }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--border-strong)]"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-medium text-[var(--text)] group-hover:text-[var(--accent)]">
          {highlight(link.name, query)}
        </h3>
        <span
          aria-hidden
          className="text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </div>
      {link.description ? (
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          {highlight(link.description, query)}
        </p>
      ) : null}
      <span className="mt-auto pt-3 font-mono text-xs text-[var(--text-muted)]">
        {hostFromUrl(link.url)}
      </span>
    </a>
  );
}
