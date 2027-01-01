import Link from "next/link";
import { Search, Theme } from "@/components/controls";
import { getDocs, techs } from "@/lib/docs";

// Header and desk colour belong to each page: Next.js keeps left pages in the DOM, hidden,
// so colouring <body> from page content would leak from one language to the next.
export function Shell({ tech, children }: { tech?: string; children: React.ReactNode }) {
  const docs = getDocs();
  return (
    <div className="page" data-tech={tech}>
      <header>
        <Link href="/" className="brand">OwnDocu</Link>
        <nav aria-label="Technologies">
          {Object.entries(techs).map(([key, label]) => {
            const first = docs.find((d) => d.tech === key);
            return first && <Link key={key} href={first.href}>{label}</Link>;
          })}
        </nav>
        <Search docs={docs.map((d) => ({ href: d.href, title: d.title, label: techs[d.tech] ?? d.tech }))} />
        <Theme />
      </header>
      {children}
    </div>
  );
}
