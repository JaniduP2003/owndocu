import assert from "node:assert";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { getDocs } from "./docs.ts";

test("order, clean URLs and titles", () => {
  const root = mkdtempSync(join(tmpdir(), "docs-"));
  mkdirSync(join(root, "go"));
  writeFileSync(join(root, "go/02-b.mdx"), "no heading");
  writeFileSync(join(root, "go/01-a.mdx"), "# Alpha\n");
  assert.deepStrictEqual(getDocs(root).map((d) => [d.href, d.title]), [["/go/a", "Alpha"], ["/go/b", "b"]]);
});
