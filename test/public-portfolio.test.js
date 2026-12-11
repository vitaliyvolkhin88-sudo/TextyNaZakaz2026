"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const samplePath = "portfolio/2026-12-11-demo-pack.md";
const { PUBLIC_FILES } = require("../scripts/build-netlify.js");

test("the Dec 11 synthetic sample pack is linked and included in the public build", () => {
  const index = fs.readFileSync(path.join(root, "index.html"), "utf8");

  assert.ok(fs.statSync(path.join(root, samplePath)).isFile());
  assert.ok(index.includes(`href="/${samplePath}"`));
  assert.ok(PUBLIC_FILES.includes(samplePath));
});
