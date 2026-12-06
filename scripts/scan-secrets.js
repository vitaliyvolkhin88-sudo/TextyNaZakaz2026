"use strict";

const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const MAX_FILE_BYTES = 1024 * 1024;
const SECRET_PATTERNS = Object.freeze([
  ["Telegram bot token", /\\b\\d{6,}:[A-Za-z0-9_-]{30,}\\b/g],
  ["Private key PEM", /-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/g],
  ["GitHub access token", /\\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})\\b/g],
  ["AWS access key", /\\bAKIA[0-9A-Z]{16}\\b/g],
  ["Google API key", /\\bAIza[0-9A-Za-z_-]{35}\\b/g],
  ["Slack token", /\\bxox[baprs]-[A-Za-z0-9-]{10,}\\b/g],
  ["Stripe live secret key", /\\b(?:sk|rk)_live_[A-Za-z0-9]{20,}\\b/g]
]);

function findSecretsInText(value) {
  const text = String(value ?? "");
  const findings = [];

  for (const [name, pattern] of SECRET_PATTERNS) {
    pattern.lastIndex = 0;
    if (pattern.test(text)) findings.push(name);
  }

  return findings;
}

function listTrackedFiles(root) {
  const output = execFileSync("git", ["ls-files", "-z"], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: 10 * 1024 * 1024
  });

  return output.split("\\0").filter(Boolean);
}

function scanTrackedFiles(root = process.cwd()) {
  const repositoryRoot = path.resolve(root);
  const files = listTrackedFiles(repositoryRoot);
  const findings = [];

  for (const relativePath of files) {
    const absolutePath = path.resolve(repositoryRoot, relativePath);
    if (!absolutePath.startsWith(repositoryRoot + path.sep)) continue;

    let metadata;
    try {
      metadata = fs.lstatSync(absolutePath);
    } catch {
      continue;
    }

    if (!metadata.isFile() || metadata.isSymbolicLink() || metadata.size > MAX_FILE_BYTES) {
      continue;
    }

    const buffer = fs.readFileSync(absolutePath);
    if (buffer.includes(0)) continue;

    const matches = findSecretsInText(buffer.toString("utf8"));
    for (const type of matches) findings.push({ path: relativePath, type });
  }

  return findings;
}

if (require.main === module) {
  try {
    const findings = scanTrackedFiles();
    if (findings.length) {
      process.stderr.write(
        "Potential high-confidence credential formats detected (values are suppressed):\\n" +
        findings.map((item) => "- " + item.path + ": " + item.type).join("\\n") +
        "\\n"
      );
      process.exitCode = 1;
    } else {
      process.stdout.write("No high-confidence credential patterns detected in tracked text files.\\n");
    }
  } catch {
    process.stderr.write("Secret scan could not complete: run this command inside a Git checkout.\\n");
    process.exitCode = 2;
  }
}

module.exports = { findSecretsInText, scanTrackedFiles };
