import Link from "next/link";
import { ViewTransition } from "react";
import { Shell } from "@/components/shell";
import { getDocs, techs } from "@/lib/docs";

export default function Home() {
  const docs = getDocs();
  return (
    <Shell>
      <ViewTransition name="sheet" default="turn">
        <main className="sheet cover">
          <h1>OwnDocu</h1>
          <ul>
            {Object.entries(techs).map(([key, label]) => {
              const first = docs.find((d) => d.tech === key);
              return first && <li key={key}><Link href={first.href}>{label}</Link></li>;
            })}
          </ul>
        </main>
      </ViewTransition>
    </Shell>
  );
}
