import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque, Geist_Mono } from "next/font/google";
import "./globals.css";

const body = Atkinson_Hyperlegible({ variable: "--body", weight: ["400", "700"], subsets: ["latin"] });
const head = Bricolage_Grotesque({ variable: "--head", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OwnDocu",
  description: "My own notes on Python, Next.js and Go.",
};

// Runs before first paint: sets the theme, then notes where each click lands (--x, --y) for the
// colour spread in globals.css; the keyboard gets the top centre.
const script = `{
const root = document.documentElement;
root.dataset.theme = localStorage.theme || (matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light");
addEventListener("click", (e) => {
  if (!e.isTrusted) return; // the repeat below keeps the first position
  const { clientX: x, clientY: y } = e, turn = document.activeViewTransition;
  root.style.setProperty("--x", e.detail ? x + "px" : "50%");
  root.style.setProperty("--y", e.detail ? y + "px" : "0px");
  // The browser sends a click made during a transition to <html>: finish it, then click what is really there.
  if (turn && e.target === root) {
    turn.skipTransition();
    turn.finished.then(() => document.elementFromPoint(x, y)?.click());
  }
}, true);
}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline view-transition-name stops React dropping `root` from the transition, which would skip the spread.
    <html lang="en" className={`${body.variable} ${head.variable} ${mono.variable}`} style={{ viewTransitionName: "root" }} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: script }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
