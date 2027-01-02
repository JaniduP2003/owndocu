import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

export const techs: Record<string, string> = { go: "Go", python: "Python", clerk: "Clerk", nextjs: "Next.js", traefik: "Traefik", docker: "Docker", "deep-learning": "Deep Learning" };

// Section folders that are code packages, shown with their import path.
export const packages: Record<string, string> = { "net-http": "net/http" };

// Technologies whose pages are steps in order, shown joined by a line in the sidebar.
export const stepped = ["deep-learning"];

// Every .mdx file under content/, ordered by path. "01-" prefixes set order and stay out of URLs.
export function getDocs(root = join(/*turbopackIgnore: true*/ process.cwd(), "content")) {
  return readdirSync(root, { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".mdx"))
    .sort()
    .map((f) => {
      const file = f.slice(0, -4).replaceAll("\\", "/");
      const slug = file.split("/").map((s) => s.replace(/^\d+-/, ""));
      const title = readFileSync(join(/*turbopackIgnore: true*/ root, f), "utf8").match(/^# (.+)$/m)?.[1] ?? slug.at(-1)!;
      return { file, slug, title, href: "/" + slug.join("/"), tech: slug[0] };
    });
}
