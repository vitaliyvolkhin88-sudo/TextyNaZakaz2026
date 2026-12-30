const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const { PUBLIC_FILES } = require("../scripts/build-netlify.js");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const htmlEn = fs.readFileSync(path.join(root, "index-en.html"), "utf8");

test("Russian landing page offers Telegram, prices, and a writing sample", () => {
  assert.match(html, /https:\/\/t\.me\/TextyNaZakaz2026Bot/);
  assert.match(html, /href="#prices"/);
  assert.match(html, /portfolio-russian-social-ad-editing-demo\.md/);
});

test("Russian landing page labels portfolio material as demonstration, not client work", () => {
  assert.match(html, /демонстрационные, не оплаченные клиентские кейсы/i);
});

test("Russian landing page keeps the published starting prices visible", () => {
  assert.match(html, /от 300 ₽/);
  assert.match(html, /от 500 ₽/);
  assert.match(html, /от 700 ₽/);
});

test("English landing page links to an existing sample included in the public build", () => {
  const sample = "portfolio-ai-platform-copy-demo-en.md";
  assert.ok(htmlEn.includes('href="/' + sample + '"'));
  assert.ok(fs.statSync(path.join(root, sample)).isFile());
  assert.ok(PUBLIC_FILES.includes(sample));
});

test("Russian landing page links to the Stories and Reels sample included in the public build", () => {
  const sample = "portfolio/instagram-stories-reels-demo-2026-12-08.md";
  assert.ok(html.includes('href="/' + sample + '"'));
  assert.ok(fs.statSync(path.join(root, sample)).isFile());
  assert.ok(PUBLIC_FILES.includes(sample));
});


test("Russian landing page links to the property listing demo included in the public build", () => {
  const sample = "portfolio/2026-12-25-property-short-copy-demo-ru.md";
  assert.ok(html.includes('href="/' + sample + '"'));
  assert.ok(fs.statSync(path.join(root, sample)).isFile());
  assert.ok(PUBLIC_FILES.includes(sample));
});

test("Russian landing page links to the review-response demo included in the public build", () => {
  const sample = "portfolio/2026-12-26-review-response-editing-demo-ru.md";
  assert.ok(html.includes('href="/' + sample + '"'));
  assert.ok(fs.statSync(path.join(root, sample)).isFile());
  assert.ok(PUBLIC_FILES.includes(sample));
});
