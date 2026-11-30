const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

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
