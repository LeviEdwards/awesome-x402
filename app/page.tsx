import Image from "next/image";
import { loadReadme } from "@/lib/parseReadme";
import { Directory } from "@/components/Directory";

export default function HomePage() {
  const readme = loadReadme();
  const linkSections = readme.sections.filter((s) => s.links.length > 0);
  const proseSections = readme.sections.filter(
    (s) => s.links.length === 0 && s.prose.length > 0,
  );
  const about = proseSections.find((s) => /what is x402/i.test(s.title));

  const totalLinks = linkSections.reduce((n, s) => n + s.links.length, 0);

  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-10 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <Image
          src="/merit-logo.webp"
          alt="Merit logo"
          width={96}
          height={96}
          className="rounded-lg border border-[var(--border)] bg-[var(--bg-elev)] p-2"
          priority
        />
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            {readme.title}
          </h1>
          <p className="mt-2 max-w-2xl text-[var(--text-muted)]">
            {readme.intro}
          </p>
          <div className="mt-3 flex flex-wrap gap-3 text-sm text-[var(--text-muted)]">
            <span>
              {totalLinks} links across {linkSections.length} sections
            </span>
            <span aria-hidden>•</span>
            <a
              href="https://github.com/LeviEdwards/awesome-x402"
              target="_blank"
              rel="noreferrer"
            >
              View on GitHub
            </a>
            <span aria-hidden>•</span>
            <a
              href="https://github.com/LeviEdwards/awesome-x402/blob/main/README.md"
              target="_blank"
              rel="noreferrer"
            >
              README
            </a>
          </div>
        </div>
      </header>

      {about ? (
        <section className="mb-10 rounded-xl border border-[var(--border)] bg-[var(--bg-elev)] p-5">
          <h2 className="text-sm font-medium uppercase tracking-wider text-[var(--text-muted)]">
            {about.title}
          </h2>
          <p className="mt-2 text-[var(--text)]">{about.prose.join(" ")}</p>
        </section>
      ) : null}

      <Directory sections={linkSections} />

      <footer className="mt-16 border-t border-[var(--border)] pt-6 text-sm text-[var(--text-muted)]">
        <p>
          This site is generated from{" "}
          <a
            href="https://github.com/LeviEdwards/awesome-x402/blob/main/README.md"
            target="_blank"
            rel="noreferrer"
          >
            README.md
          </a>{" "}
          on every push. Contribute by opening a PR against the README — the
          site rebuilds automatically.
        </p>
      </footer>
    </main>
  );
}
