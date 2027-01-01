import Link from "next/link";
import { Shell } from "@/components/shell";

export default function NotFound() {
  return (
    <Shell>
      <main className="sheet cover">
        <h1>Page not found</h1>
        <p><Link href="/">Back to the start</Link>, or press Ctrl K to search.</p>
      </main>
    </Shell>
  );
}
