"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { PUBLIC_FILES } = require("./build-netlify.js");

function collectPublicFiles(directory, root = directory) {
  const files = [];

  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const absolutePath = path.join(directory, entry.name);

    if (entry.isSymbolicLink()) {
      throw new Error("Public build contains a symbolic link: " + path.relative(root, absolutePath));
    }

    if (entry.isDirectory()) {
      files.push(...collectPublicFiles(absolutePath, root));
    } else if (entry.isFile()) {
      files.push(path.relative(root, absolutePath).split(path.sep).join("/"));
    } else {
      throw new Error("Public build contains an unsupported filesystem entry: " + path.relative(root, absolutePath));
    }
  }

  return files;
}

function verifyPublicBuild(outputDirectory = path.resolve(__dirname, "..", "dist"), expectedFiles = PUBLIC_FILES) {
  const output = path.resolve(outputDirectory);
  const metadata = fs.lstatSync(output);
  if (metadata.isSymbolicLink() || !metadata.isDirectory()) {
    throw new Error("Public build output must be a real directory, not a symbolic link");
  }

  const expected = [...expectedFiles].sort();
  const actual = collectPublicFiles(output).sort();
  const missing = expected.filter((file) => !actual.includes(file));
  const unexpected = actual.filter((file) => !expected.includes(file));

  if (missing.length || unexpected.length) {
    const details = [];
    if (missing.length) details.push("missing: " + missing.join(", "));
    if (unexpected.length) details.push("unexpected: " + unexpected.join(", "));
    throw new Error("Public build file set does not match the allowlist (" + details.join("; ") + ")");
  }

  return actual;
}

if (require.main === module) {
  try {
    const files = verifyPublicBuild();
    process.stdout.write("Public build matches the exact allowlist (" + files.length + " files):\n" +
      files.map((file) => "- " + file).join("\n") + "\n");
  } catch (error) {
    process.stderr.write(error.message + "\n");
    process.exitCode = 1;
  }
}

module.exports = { collectPublicFiles, verifyPublicBuild };
