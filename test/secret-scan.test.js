const test = require("node:test");
const assert = require("node:assert/strict");

const { findSecretsInText } = require("../scripts/scan-secrets.js");

test("detects a Telegram bot token format without returning its value", () => {
  const candidate = "123456:" + "A".repeat(36);
  const findings = findSecretsInText("BOT_TOKEN=" + candidate);

  assert.deepEqual(findings, ["Telegram bot token"]);
  assert.equal(findings.includes(candidate), false);
});

test("detects a GitHub access token format", () => {
  const candidate = "ghp_" + "A".repeat(36);
  assert.deepEqual(findSecretsInText(candidate), ["GitHub access token"]);
});

test("detects a PEM private-key marker", () => {
  const marker = "-----BEGIN " + "PRIVATE KEY-----";
  assert.deepEqual(findSecretsInText(marker), ["Private key PEM"]);
});

test("detects an AWS access-key identifier", () => {
  const candidate = "AKIA" + "A".repeat(16);
  assert.deepEqual(findSecretsInText(candidate), ["AWS access key"]);
});

test("detects a Google API key format", () => {
  const candidate = "AIza" + "A".repeat(35);
  assert.deepEqual(findSecretsInText(candidate), ["Google API key"]);
});

test("does not flag environment lookups or obvious test placeholders", () => {
  const benign = [
    "const token = process.env.BOT_TOKEN;",
    'const fixture = "test-token-not-a-real-credential";',
    "WEBHOOK_SECRET is read from the environment.",
    "ADMIN_CHAT_ID is an ordinary configuration name."
  ].join("\n");

  assert.deepEqual(findSecretsInText(benign), []);
});

test("detects a fine-grained GitHub access token format", () => {
  const candidate = "github_pat_" + "A".repeat(36);
  const findings = findSecretsInText(candidate);

  assert.deepEqual(findings, ["GitHub access token"]);
  assert.equal(findings.includes(candidate), false);
});

test("detects a Slack token format", () => {
  const candidate = "xoxb-" + "A".repeat(20);
  const findings = findSecretsInText(candidate);

  assert.deepEqual(findings, ["Slack token"]);
  assert.equal(findings.includes(candidate), false);
});

test("detects a Stripe live secret key format", () => {
  const candidate = "sk_live_" + "A".repeat(24);
  const findings = findSecretsInText(candidate);

  assert.deepEqual(findings, ["Stripe live secret key"]);
  assert.equal(findings.includes(candidate), false);
});
