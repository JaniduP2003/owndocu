"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function Copy() {
  const [done, setDone] = useState(false);
  return (
    <button
      className="copy"
      onClick={async (e) => {
        await navigator.clipboard.writeText(e.currentTarget.closest(".code")!.querySelector("pre")!.textContent!);
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export function Theme() {
  return (
    <button
      onClick={() => {
        const root = document.documentElement;
        root.dataset.theme = localStorage.theme = root.dataset.theme === "dark" ? "light" : "dark";
      }}
    >
      Light / dark
    </button>
  );
}

export function Search({ docs }: { docs: { href: string; title: string; label: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const router = useRouter();
  const hits = docs.filter((d) => `${d.label} ${d.title}`.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        dialog.current?.showModal();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  // ponytail: Tab moves through results and titles only are searched; add arrow keys or full text when pages pile up.
  return (
    <>
      <button onClick={() => dialog.current?.showModal()}>
        Search <kbd>Ctrl K</kbd>
      </button>
      <dialog ref={dialog} closedby="any" onClose={() => setQuery("")}>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!hits[0]) return;
            dialog.current?.close();
            router.push(hits[0].href);
          }}
        >
          <input autoFocus aria-label="Search pages" placeholder="Search pages" value={query} onChange={(e) => setQuery(e.target.value)} />
        </form>
        <ul>
          {hits.map((d) => (
            <li key={d.href}>
              <Link href={d.href} onClick={() => dialog.current?.close()}>
                {d.title} <small>{d.label}</small>
              </Link>
            </li>
          ))}
        </ul>
        {!hits.length && <p>No page matches. Try a shorter word.</p>}
      </dialog>
    </>
  );
}

// Lights up the n-th code block of the page (or several, n={[3, 4]}) for 1 second. Pressing again, or another button, turns it off.
let timer: ReturnType<typeof setTimeout>;
export function Show({ n }: { n: number | number[] }) {
  return (
    <p>
      <button
        className="show"
        aria-pressed="false"
        onClick={(e) => {
          const button = e.currentTarget;
          const article = button.closest("article")!;
          const on = button.ariaPressed !== "true";
          article.querySelectorAll(".show").forEach((b) => (b.ariaPressed = "false"));
          article.querySelectorAll(".code").forEach((c, i) => c.classList.toggle("lit", on && [n].flat().includes(i + 1)));
          button.ariaPressed = String(on);
          clearTimeout(timer);
          if (on)
            timer = setTimeout(() => {
              button.ariaPressed = "false";
              article.querySelectorAll(".lit").forEach((c) => c.classList.remove("lit"));
            }, 1000);
          if (on) article.querySelector(".lit")?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }}
      >
        Highlight code
      </button>
    </p>
  );
}
