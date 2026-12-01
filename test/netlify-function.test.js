const test = require("node:test");
const assert = require("node:assert/strict");

const webhookPath = require.resolve("../api/webhook.js");
const functionPath = require.resolve("../netlify/functions/telegram-webhook.js");

function loadHandler(env = {}) {
  const keys = ["BOT_TOKEN", "ADMIN_CHAT_ID", "WEBHOOK_SECRET"];
  const previous = new Map(keys.map((key) => [key, process.env[key]]));

  for (const key of keys) {
    if (Object.hasOwn(env, key)) process.env[key] = env[key];
    else delete process.env[key];
  }

  delete require.cache[webhookPath];
  delete require.cache[functionPath];
  const handler = require(functionPath).handler;

  for (const key of keys) {
    const value = previous.get(key);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  return handler;
}

function event(method, body, headers = {}) {
  return {
    httpMethod: method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    isBase64Encoded: false
  };
}

test("Netlify GET health check delegates to the existing webhook", async () => {
  const handler = loadHandler();
  const result = await handler(event("GET"));

  assert.equal(result.statusCode, 200);
  assert.match(result.body, /endpoint is active/i);
  assert.equal(result.headers["cache-control"], "no-store");
});

test("Netlify adapter rejects unsupported methods", async () => {
  const handler = loadHandler();
  const result = await handler(event("PUT", {}));

  assert.equal(result.statusCode, 405);
  assert.equal(result.body, "Method Not Allowed");
});

test("Netlify adapter rejects malformed JSON before calling the webhook", async () => {
  const handler = loadHandler({ BOT_TOKEN: "test-token", WEBHOOK_SECRET: "test-secret" });
  const result = await handler({
    httpMethod: "POST",
    headers: {},
    body: "{invalid-json",
    isBase64Encoded: false
  });

  assert.equal(result.statusCode, 400);
  assert.match(result.body, /Invalid JSON/i);
});

test("Netlify adapter enforces the request body size limit", async () => {
  const handler = loadHandler({ BOT_TOKEN: "test-token", WEBHOOK_SECRET: "test-secret" });
  const result = await handler({
    httpMethod: "POST",
    headers: {},
    body: "x".repeat(256 * 1024 + 1),
    isBase64Encoded: false
  });

  assert.equal(result.statusCode, 413);
  assert.match(result.body, /too large/i);
});

test("Netlify adapter normalizes header names and forwards Telegram secret validation", async () => {
  const handler = loadHandler({
    BOT_TOKEN: "test-token-not-a-real-credential",
    WEBHOOK_SECRET: "test-secret"
  });

  const result = await handler(event("POST", {}, {
    "X-Telegram-Bot-Api-Secret-Token": "wrong-secret"
  }));

  assert.equal(result.statusCode, 401);
  assert.equal(result.body, "Unauthorized");
});

test("Netlify adapter forwards a valid JSON update and preserves the no-admin warning", async () => {
  const handler = loadHandler({
    BOT_TOKEN: "test-token-not-a-real-credential",
    WEBHOOK_SECRET: "test-secret"
  });
  const previousFetch = global.fetch;
  const calls = [];

  global.fetch = async (_url, options) => {
    calls.push(JSON.parse(options.body));
    return {
      ok: true,
      async json() {
        return { ok: true, result: { message_id: calls.length } };
      }
    };
  };

  try {
    const result = await handler(event("POST", {
      message: { chat: { id: 42 }, text: "Нужен короткий пост" }
    }, {
      "X-Telegram-Bot-Api-Secret-Token": "test-secret"
    }));

    assert.equal(result.statusCode, 200);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].chat_id, 42);
    assert.match(calls[0].text, /приём заявок временно не подключён/i);
  } finally {
    global.fetch = previousFetch;
  }
});
