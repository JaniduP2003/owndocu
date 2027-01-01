import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Shell } from "@/components/shell";
import { getDocs, packages, stepped, techs } from "@/lib/docs";

// Every known page is prerendered, so reading params without a <Suspense> placeholder is intended.
// A placeholder would flash empty and spoil the page turn.
export const instant = false;

export function generateStaticParams() {
  return getDocs().map(({ slug }) => ({ slug }));
}

export default async function Page({ params }: PageProps<"/[...slug]">) {
  const href = "/" + (await params).slug.join("/");
  const docs = getDocs();
  const doc = docs.find((d) => d.href === href);
  if (!doc) notFound();

  const { default: Note } = await import(`@/content/${doc.file}.mdx`);
  const siblings = docs.filter((d) => d.tech === doc.tech);
  const i = siblings.indexOf(siblings.find((d) => d.href === href)!);
  const prev = siblings[i - 1];
  const next = siblings[i + 1];
  // slug[1] is a section only when a page name follows it
  const section = (d: (typeof docs)[number]) => (d.slug.length > 2 ? d.slug[1] : "");

  return (
    <Shell tech={doc.tech}>
      <div className="book">
        <details className="menu" key={href}>
          <summary>Pages</summary>
          <nav aria-label="Pages">
            {Object.entries(techs).map(([tech, label]) => {
              const pages = docs.filter((d) => d.tech === tech);
              return pages.length > 0 && (
                <div key={tech} data-steps={stepped.includes(tech) || undefined}>
                  <h2>{label}</h2>
                  {[...new Set(pages.map(section))].map((name) => {
                    const links = pages.filter((d) => section(d) === name).map((d) => (
                      <Link key={d.href} href={d.href} className={d.slug.length > 3 ? "sub" : undefined} aria-current={d.href === href ? "page" : undefined}>{d.title}</Link>
                    ));
                    return packages[name] ? (
                      <details key={name} className="pkg" open>
                        <summary>
                          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
                            <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />
                          </svg>
                          {packages[name]} <small>package</small>
                        </summary>
                        <div>{links}</div>
                      </details>
                    ) : (
                      <div key={name}>
                        {name && <h3>{name.replaceAll("-", " ")}</h3>}
                        {links}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </nav>
        </details>
        <ViewTransition name="sheet" default="turn">
          <main className="sheet">
            <article key={href}><Note /></article>
            <footer>
              {prev && <Link href={prev.href}>← {prev.title}</Link>}
              {next && <Link href={next.href} className="next">{next.title} →</Link>}
            </footer>
            {["go", "traefik"].includes(doc.tech) && <p className="credit">Go gopher designed by Renee French, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.</p>}
          </main>
        </ViewTransition>
      </div>
    </Shell>
  );
}
