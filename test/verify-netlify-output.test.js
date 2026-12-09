"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { verifyPublicBuild } = require("../scripts/verify-netlify-output.js");

function makeDirectory(t) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "texty-public-build-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  return directory;
}

test("accepts an exact allowlist including nested public files", (t) => {
  const directory = makeDirectory(t);
  fs.mkdirSync(path.join(directory, "portfolio"));
  fs.writeFileSync(path.join(directory, "index.html"), "public");
  fs.writeFileSync(path.join(directory, "portfolio", "sample.md"), "demo");

  assert.deepEqual(
    verifyPublicBuild(directory, ["index.html", "portfolio/sample.md"]),
    ["index.html", "portfolio/sample.md"]
  );
});

test("rejects unexpected files in the public build", (t) => {
  const directory = makeDirectory(t);
  fs.writeFileSync(path.join(directory, "index.html"), "public");
  fs.writeFileSync(path.join(directory, "dashboard.html"), "must not publish");

  assert.throws(
    () => verifyPublicBuild(directory, ["index.html"]),
    /unexpected: dashboard\.html/
  );
});

test("rejects missing files from the public build", (t) => {
  const directory = makeDirectory(t);
  fs.writeFileSync(path.join(directory, "index.html"), "public");

  assert.throws(
    () => verifyPublicBuild(directory, ["index.html", "portfolio/sample.md"]),
    /missing: portfolio\/sample\.md/
  );
});

test("rejects symbolic links inside the public build", (t) => {
  const directory = makeDirectory(t);
  const target = path.join(directory, "target.txt");
  fs.writeFileSync(target, "target");
  fs.symlinkSync(target, path.join(directory, "linked.txt"));

  assert.throws(
    () => verifyPublicBuild(directory, ["linked.txt"]),
    /symbolic link/
  );
});

test("rejects a symbolic link used as the public build root", (t) => {
  const directory = makeDirectory(t);
  const target = path.join(directory, "target");
  const link = path.join(directory, "dist-link");
  fs.mkdirSync(target);
  fs.symlinkSync(target, link, "dir");

  assert.throws(
    () => verifyPublicBuild(link, []),
    /real directory, not a symbolic link/
  );
});
