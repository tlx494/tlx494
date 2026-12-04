// Internal links to a page must use its final URL with the trailing slash.
// GitHub Pages answers "/steady" with a 301 to "/steady/", and Search Console
// reports every linked redirect as "Page with redirect".
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) return htmlFiles(p);
    return p.endsWith(".html") ? [p] : [];
  });
}

test("internal page links end with a slash", () => {
  const bad = [];
  for (const file of [...htmlFiles("public"), "tools/build-steady-pages.mjs"]) {
    // A path with no file extension and no trailing slash is a page that redirects.
    for (const m of readFileSync(file, "utf8").matchAll(/href="(\/[a-z0-9/-]*[a-z0-9])"/g)) {
      bad.push(`${file}: ${m[1]}`);
    }
  }
  assert.deepEqual(bad, []);
});
