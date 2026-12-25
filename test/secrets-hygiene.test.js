const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const skippedDirectories = new Set([".git", "node_modules", ".vercel", "coverage"]);
const textExtensions = new Set([".js", ".json", ".html", ".yml", ".yaml", ".md", ".csv", ".txt", ".sh"]);

function listTextFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      return skippedDirectories.has(entry.name) ? [] : listTextFiles(fullPath);
    }
    if (entry.isFile() && (textExtensions.has(path.extname(entry.name)) || entry.name === ".gitignore")) {
      return [fullPath];
    }
    return [];
  });
}

test("local secrets, internal lead tracking, Vercel metadata, and generated files are ignored", () => {
  const ignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8").split(/\r?\n/);
  for (const requiredRule of [".env", ".env.*", "!.env.example", ".vercel/", ".netlify/", "node_modules/", "dist/", "/leads/"]) {
    assert.ok(ignore.includes(requiredRule), `Missing .gitignore rule: ${requiredRule}`);
  }
});

test("Telegram credentials are read from environment variables", () => {
  const webhook = fs.readFileSync(path.join(root, "api", "webhook.js"), "utf8");
  assert.match(webhook, /process\.env\.BOT_TOKEN/);
  assert.match(webhook, /process\.env\.ADMIN_CHAT_ID/);
  assert.match(webhook, /process\.env\.WEBHOOK_SECRET/);
});

test("repository text files contain no common hard-coded credential patterns", () => {
  const patterns = [
    { name: "Telegram bot token", regex: /\b\d{6,}:[A-Za-z0-9_-]{30,}\b/g },
    { name: "GitHub classic token", regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,}\b/g },
    { name: "GitHub fine-grained token", regex: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/g },
    { name: "OpenAI API key", regex: /\bsk-(?:proj-)?[A-Za-z0-9_-]{20,}\b/g },
    { name: "Stripe live secret", regex: /\bsk_live_[A-Za-z0-9]{16,}\b/g },
    { name: "Slack token", regex: /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/g },
    { name: "Private key header", regex: /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/g }
  ];

  const findings = [];
  for (const file of listTextFiles(root)) {
    const stat = fs.statSync(file);
    if (stat.size > 1024 * 1024) continue;
    const content = fs.readFileSync(file, "utf8");
    if (content.includes("\u0000") || content.includes("\uFFFD")) continue;
    for (const pattern of patterns) {
      pattern.regex.lastIndex = 0;
      if (pattern.regex.test(content)) findings.push(`${path.relative(root, file)}: ${pattern.name}`);
    }
  }

  assert.deepEqual(findings, [], `Possible credentials found (values intentionally omitted):\n${findings.join("\n")}`);
});

test("public README does not index internal lead-tracking files", () => {
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  assert.equal(readme.includes("](leads/"), false);
  assert.match(readme, /папка `leads\/` уже отслеживается/i);
  assert.match(readme, /не скрывает и не удаляет уже отслеживаемые файлы/i);
});
