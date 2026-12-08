const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const { copyPublicFiles, PUBLIC_FILES } = require("../scripts/build-netlify.js");
const ROOT = path.resolve(__dirname, "..");

async function listFiles(directory, relativeDirectory = "") {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const relativePath = path.posix.join(relativeDirectory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listFiles(path.join(directory, entry.name), relativePath));
    } else {
      files.push(relativePath);
    }
  }

  return files.sort();
}

test("Netlify build publishes only the explicit public allowlist", async () => {
  const output = await fs.mkdtemp(path.join(os.tmpdir(), "texty-netlify-build-"));

  try {
    const copied = await copyPublicFiles(output);
    const published = await listFiles(output);

    assert.deepEqual(copied, [...PUBLIC_FILES]);
    assert.deepEqual(published, [...PUBLIC_FILES].sort());

    for (const file of PUBLIC_FILES) {
      const content = await fs.readFile(path.join(output, file), "utf8");
      assert.ok(content.length > 0, file + " should not be empty");
    }

    for (const privateOrInternal of [
      "dashboard.html",
      "dashboard-utils.js",
      "api",
      "leads",
      "test",
      "README.md",
      ".env"
    ]) {
      await assert.rejects(fs.access(path.join(output, privateOrInternal)));
    }
  } finally {
    await fs.rm(output, { recursive: true, force: true });
  }
});

test("Netlify build refuses to write into the repository or a parent directory", async () => {
  await assert.rejects(copyPublicFiles(ROOT), /repository root/i);
  await assert.rejects(copyPublicFiles(path.dirname(ROOT)), /repository root/i);
});

test("Netlify build refuses output symlinks that resolve to the source root or its parent", async () => {
  const temporaryRoot = await fs.mkdtemp(path.join(os.tmpdir(), "texty-netlify-output-link-"));
  const sourceRoot = path.join(temporaryRoot, "source");
  const linkToSource = path.join(temporaryRoot, "output-source-link");
  const linkToParent = path.join(temporaryRoot, "output-parent-link");

  try {
    await fs.mkdir(sourceRoot, { recursive: true });
    await fs.symlink(sourceRoot, linkToSource, "dir");
    await fs.symlink(temporaryRoot, linkToParent, "dir");

    await assert.rejects(
      copyPublicFiles(linkToSource, sourceRoot),
      /repository root/i
    );
    await assert.rejects(
      copyPublicFiles(linkToParent, sourceRoot),
      /repository root/i
    );
    assert.deepEqual(await fs.readdir(sourceRoot), []);
  } finally {
    await fs.rm(temporaryRoot, { recursive: true, force: true });
  }
});

test("Netlify build refuses to write inside the source tree outside dist", async () => {
  const temporaryRoot = await fs.mkdtemp(path.join(os.tmpdir(), "texty-netlify-nested-output-"));
  const sourceRoot = path.join(temporaryRoot, "source");
  const nestedOutput = path.join(sourceRoot, "portfolio");

  try {
    await fs.mkdir(sourceRoot, { recursive: true });
    await assert.rejects(
      copyPublicFiles(nestedOutput, sourceRoot),
      /outside dist/i
    );
  } finally {
    await fs.rm(temporaryRoot, { recursive: true, force: true });
  }
});

test("Netlify build refuses symbolic links in the public allowlist", async () => {
  const temporaryRoot = await fs.mkdtemp(path.join(os.tmpdir(), "texty-netlify-symlink-"));
  const sourceRoot = path.join(temporaryRoot, "source");
  const output = path.join(temporaryRoot, "dist");
  const privateFile = path.join(temporaryRoot, "private-not-for-publication.txt");

  try {
    await fs.mkdir(sourceRoot, { recursive: true });
    await fs.writeFile(privateFile, "private fixture");
    for (const relativePath of PUBLIC_FILES.slice(1)) {
      const target = path.join(sourceRoot, relativePath);
      await fs.mkdir(path.dirname(target), { recursive: true });
      await fs.writeFile(target, "public fixture");
    }

    await fs.symlink(privateFile, path.join(sourceRoot, PUBLIC_FILES[0]));

    await assert.rejects(
      copyPublicFiles(output, sourceRoot),
      /symbolic link/i
    );
    await assert.rejects(fs.access(path.join(output, PUBLIC_FILES[0])));
  } finally {
    await fs.rm(temporaryRoot, { recursive: true, force: true });
  }
});
