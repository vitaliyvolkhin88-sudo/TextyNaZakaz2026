"use strict";

const fs = require("node:fs/promises");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");
const PUBLIC_FILES = Object.freeze([
  "index.html",
  "index-en.html",
  "portfolio-russian-social-ad-editing-demo.md",
  "portfolio-ai-platform-copy-demo-en.md",
  "portfolio/instagram-stories-reels-demo-2026-12-08.md",
  "portfolio/2026-12-11-demo-pack.md",
  "portfolio/2026-12-13-product-card-demo.md",
  "portfolio/2026-12-14-editorial-b2b-demo.md",
  "portfolio/2026-12-25-property-short-copy-demo-ru.md",
  "portfolio/2026-12-26-review-response-editing-demo-ru.md"
]);

async function copyPublicFiles(outputDirectory, sourceRoot = ROOT) {
  const root = await fs.realpath(path.resolve(sourceRoot));
  const output = path.resolve(outputDirectory);
  const isRepositoryOrParent = root === output ||
    root.startsWith(output.endsWith(path.sep) ? output : output + path.sep);

  if (isRepositoryOrParent) {
    throw new Error("Refusing to write the public build into the repository root or one of its parent directories");
  }

  await fs.mkdir(output, { recursive: true });

  // Check the resolved destination as well as its lexical path: an output
  // symlink must not redirect a build into the source tree or its parent.
  const realOutput = await fs.realpath(output);
  const realOutputIsRepositoryOrParent = root === realOutput ||
    root.startsWith(realOutput.endsWith(path.sep) ? realOutput : realOutput + path.sep);

  if (realOutputIsRepositoryOrParent) {
    throw new Error("Refusing to write the public build into the repository root or one of its parent directories");
  }

  // The only permitted destination inside the source tree is the dedicated
  // dist directory used by buildSite().
  const expectedBuildOutput = path.join(root, "dist");
  if (realOutput.startsWith(root + path.sep) && realOutput !== expectedBuildOutput) {
    throw new Error("Refusing to write the public build inside the source tree outside dist");
  }

  for (const relativePath of PUBLIC_FILES) {
    const source = path.resolve(root, relativePath);
    if (!source.startsWith(root + path.sep)) {
      throw new Error("Public file path escaped the repository root");
    }

    const metadata = await fs.lstat(source);
    if (metadata.isSymbolicLink() || !metadata.isFile()) {
      throw new Error("Refusing to publish a non-regular file or symbolic link: " + relativePath);
    }

    const realSource = await fs.realpath(source);
    if (!realSource.startsWith(root + path.sep)) {
      throw new Error("Public source resolved outside the repository root");
    }

    const destination = path.join(realOutput, relativePath);
    await fs.mkdir(path.dirname(destination), { recursive: true });
    await fs.copyFile(realSource, destination);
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
