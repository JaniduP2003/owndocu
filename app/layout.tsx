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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.dataset.theme=localStorage.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light")` }} />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
