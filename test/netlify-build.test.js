const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

const { buildSite, PUBLIC_FILES } = require("../scripts/build-netlify.js");

test("Netlify build publishes only the explicit public allowlist", async () => {
  const output = await fs.mkdtemp(path.join(os.tmpdir(), "texty-netlify-build-"));

  try {
    const copied = await buildSite(output);
    const published = (await fs.readdir(output)).sort();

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
