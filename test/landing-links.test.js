"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { PUBLIC_FILES } = require("../scripts/build-netlify.js");

const ROOT = path.resolve(__dirname, "..");
const PUBLIC_FILE_SET = new Set(PUBLIC_FILES);

function getLocalTargets(page) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  const hrefs = [...html.matchAll(/\\bhref\\s*=\\s*(["'])(.*?)\\1/gi)]
    .map((match) => match[2].trim())
    .filter((href) => href.startsWith("/") && !href.startsWith("//"));

  return hrefs.map((href) => {
    const pathname = decodeURIComponent(href.split(/[?#]/, 1)[0] || "/");
    return pathname === "/" ? "index.html" : pathname.replace(/^\\/+/, "");
  });
}

for (const page of ["index.html", "index-en.html"]) {
  test(page + " links only to files included in the curated public build", () => {
    const targets = getLocalTargets(page);

    assert.ok(targets.length > 0, page + " should expose at least one local navigation link");

    for (const target of targets) {
      assert.ok(
        PUBLIC_FILE_SET.has(target),
        page + " links to " + target + ", which is not in the Netlify public-file allowlist"
      );
    }
  });
}
