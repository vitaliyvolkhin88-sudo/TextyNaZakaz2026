"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const PUBLIC_FILES = Object.freeze([
  "index.html",
  "index-en.html",
  "portfolio-russian-social-ad-editing-demo.md"
]);

async function copyPublicFiles(outputDirectory) {
  const output = path.resolve(outputDirectory);
  const isRepositoryOrParent = ROOT === output ||
    ROOT.startsWith(output.endsWith(path.sep) ? output : output + path.sep);

  if (isRepositoryOrParent) {
    throw new Error("Refusing to write the public build into the repository root or one of its parent directories");
  }

  await fs.mkdir(output, { recursive: true });

  for (const relativePath of PUBLIC_FILES) {
    const source = path.resolve(ROOT, relativePath);
    if (!source.startsWith(ROOT + path.sep)) {
      throw new Error("Public file path escaped the repository root");
    }

    const destination = path.join(output, relativePath);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(source, destination);
  }

  return [...PUBLIC_FILES];
}

async function buildSite() {
  const output = path.join(ROOT, "dist");
  await fs.rm(output, { recursive: true, force: true });
  const files = await copyPublicFiles(output);
  return { output, files };
}

if (require.main === module) {
  buildSite()
    .then(({ files }) => {
      process.stdout.write("Netlify public site built:\n" + files.map((file) => "- " + file).join("\n") + "\n");
    })
    .catch((error) => {
      process.stderr.write(error.message + "\n");
      process.exitCode = 1;
    });
}

module.exports = { buildSite, copyPublicFiles, PUBLIC_FILES };
