// Every tool page leads to the app, with the stores' own badges and no logo drawn by hand.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";

const read = (p) => readFileSync(`public/steady/${p}`, "utf8");

test("each tool page has both badges in the card and in the header", () => {
  for (const p of ["metronome", "tap-tempo", "tuner", "polyrhythm", "polyrhythm/3-against-2"]) {
    const h = read(`${p}/index.html`);
    assert.equal(h.match(/app-store\.svg" alt="Download on the App Store"/g)?.length, 2, p);
    assert.equal(h.match(/google-play\.png" alt="Get it on Google Play"/g)?.length, 2, p);
    assert.match(h, /trademarks of Apple Inc\..*trademarks of Google LLC/, p);
    assert.doesNotMatch(h, /\/visit\/|cloudflareinsights/, p);
  }
  for (const f of ["app-store.svg", "google-play.png"]) assert.ok(existsSync(`public/steady/badges/${f}`));
});

test("old app links reach the tool they named", () => {
  const h = read("app/index.html");
  for (const p of ["metronome", "tap-tempo", "tuner", "polyrhythm"]) assert.ok(h.includes(`'/steady/${p}/'`), p);
});

test("the generator leaves /steady/ alone: it is written in site-scroll", () => {
  assert.doesNotMatch(readFileSync("tools/build-steady-pages.mjs", "utf8"), /path: '\/steady\/',/);
});

test("each tool page says at the bottom what is counted, and the app's policy covers only the app", () => {
  for (const p of ["metronome", "tap-tempo", "tuner", "polyrhythm", "polyrhythm/3-against-2"]) {
    const h = read(`${p}/index.html`);
    assert.match(h, /Your settings stay in this browser\. Cloudflare counts visits to this page/, p);
    assert.match(h, /href="\/privacy\/">Website privacy</, p);
    assert.doesNotMatch(h, /no tracking|steady-privacy/, p);
  }
  assert.doesNotMatch(readFileSync("public/steady-privacy/index.html", "utf8"), /web tool|polyrhythm player/i);
  assert.match(readFileSync("public/privacy/index.html", "utf8"), /Cloudflare also runs its own analytics/);
});
