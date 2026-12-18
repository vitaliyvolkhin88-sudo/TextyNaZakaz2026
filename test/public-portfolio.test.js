"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const samplePath = "portfolio/2026-12-11-demo-pack.md";
const productSamplePath = "portfolio/2026-12-13-product-card-demo.md";
const editorialSamplePath = "portfolio/2026-12-14-editorial-b2b-demo.md";
const seoSamplePath = "portfolio/2026-12-18-seo-product-guide-demo-en.md";
const { PUBLIC_FILES } = require("../scripts/build-netlify.js");

test("the Dec 11 synthetic sample pack is linked and included in the public build", () => {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");

  assert.ok(fs.statSync(path.join(root, samplePath)).isFile());
  assert.ok(index.includes(`href="/${samplePath}"`));
  assert.ok(PUBLIC_FILES.includes(samplePath));
});

test("the Dec 13 fictional product-card sample is linked and included in the public build", () => {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const sample = fs.readFileSync(path.join(root, productSamplePath), "utf8");

  assert.ok(fs.statSync(path.join(root, productSamplePath)).isFile());
  assert.ok(index.includes(`href="/${productSamplePath}"`));
  assert.ok(PUBLIC_FILES.includes(productSamplePath));
  assert.match(sample, /fictional demonstration/i);
  assert.match(sample, /must never be copied into a live listing/i);
});

test("the Dec 14 synthetic editorial and B2B sample is linked and included in the public build", () => {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const sample = fs.readFileSync(path.join(root, editorialSamplePath), "utf8");

  assert.ok(fs.statSync(path.join(root, editorialSamplePath)).isFile());
  assert.ok(index.includes(`href="/${editorialSamplePath}"`));
  assert.ok(PUBLIC_FILES.includes(editorialSamplePath));
  assert.match(sample, /All examples are synthetic practice materials/i);
  assert.match(sample, /not paid client work/i);
  assert.match(sample, /must never be reused in a real commercial claim/i);
});


test("the Dec 18 synthetic SEO guide is linked from the English landing page and included in the public build", () => {
  const index = fs.readFileSync(path.join(root, "index-en.html"), "utf8");
  const sample = fs.readFileSync(path.join(root, seoSamplePath), "utf8");

  assert.ok(fs.statSync(path.join(root, seoSamplePath)).isFile());
  assert.ok(index.includes('href="/' + seoSamplePath + '"'));
  assert.ok(PUBLIC_FILES.includes(seoSamplePath));
  assert.match(sample, /fictional, AI-assisted demonstration/i);
  assert.match(sample, /not paid client work/i);
  assert.match(sample, /Do not fill gaps with assumptions/i);
});

test("Russian and English landing pages describe Telegram as an inquiry, not order acceptance", () => {
  const ru = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const en = fs.readFileSync(path.join(root, "index-en.html"), "utf8");

  assert.match(ru, /Обсудить задачу в Telegram/);
  assert.match(ru, /только запрос на обсуждение/);
  assert.match(ru, /после согласования объёма, цены и срока/);
  assert.match(en, /Discuss a project on Telegram/);
  assert.match(en, /inquiry only/);
  assert.match(en, /scope, price and deadline are agreed/);
  assert.doesNotMatch(ru, /Оставить заявку в Telegram/);
  assert.doesNotMatch(en, /Request a quote on Telegram/);
});
