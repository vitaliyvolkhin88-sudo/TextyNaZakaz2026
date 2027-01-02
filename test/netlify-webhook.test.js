const test = require("node:test");
const assert = require("node:assert/strict");

const apiWebhookPath = require.resolve("../api/webhook.js");
const netlifyWebhookPath = require.resolve("../netlify/functions/telegram-webhook.js");

function loadHandler(env = {}) {
  const keys = ["BOT_TOKEN", "ADMIN_CHAT_ID", "WEBHOOK_SECRET", "ORDER_INTAKE_ENABLED"];
  const previous = new Map(keys.map((key) => [key, process.env[key]]));

  for (const key of keys) {
    if (Object.hasOwn(env, key)) process.env[key] = env[key];
    else delete process.env[key];
  }

  delete require.cache[apiWebhookPath];
  delete require.cache[netlifyWebhookPath];
  const handler = require(netlifyWebhookPath).handler;

  for (const key of keys) {
    const value = previous.get(key);
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }

  return handler;
}

test("GET reports endpoint status without bot configuration", async () => {
  const handler = loadHandler();
  const response = await handler({ httpMethod: "GET", headers: {} });

  assert.equal(response.statusCode, 200);
  assert.match(response.body, /endpoint is active/i);
  assert.equal(response.headers["cache-control"], "no-store");
});

test("rejects methods other than GET and POST", async () => {
  const handler = loadHandler();
  const response = await handler({ httpMethod: "PUT", headers: {}, body: "{}" });

  assert.equal(response.statusCode, 405);
  assert.equal(response.body, "Method Not Allowed");
});

test("rejects a POST request with a missing body", async () => {
  const handler = loadHandler();
  const response = await handler({ httpMethod: "POST", headers: {}, body: "" });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body, "Missing JSON request body");
});

test("rejects malformed JSON without invoking the Telegram handler", async () => {
  const handler = loadHandler();
  const response = await handler({ httpMethod: "POST", headers: {}, body: "{invalid" });

  assert.equal(response.statusCode, 400);
  assert.equal(response.body, "Invalid JSON request body");
});

test("rejects request bodies larger than 256 KiB", async () => {
  const handler = loadHandler();
  const body = JSON.stringify({ payload: "x".repeat(256 * 1024) });
  const response = await handler({ httpMethod: "POST", headers: {}, body });

  assert.equal(response.statusCode, 413);
  assert.equal(response.body, "Request body is too large");
});

test("normalizes header names before validating the Telegram secret", async () => {
  const handler = loadHandler({
    BOT_TOKEN: "test-token-not-a-real-credential",
    WEBHOOK_SECRET: "test-secret"
  });
  const response = await handler({
    httpMethod: "POST",
    headers: { "X-Telegram-Bot-Api-Secret-Token": "test-secret" },
    body: "{}"
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body, "OK");
});

test("rejects an incorrect webhook secret", async () => {
  const handler = loadHandler({
    BOT_TOKEN: "test-token-not-a-real-credential",
    WEBHOOK_SECRET: "test-secret"
  });
  const response = await handler({
    httpMethod: "POST",
    headers: { "x-telegram-bot-api-secret-token": "wrong-secret" },
    body: "{}"
  });

  assert.equal(response.statusCode, 401);
  assert.equal(response.body, "Unauthorized");
});

test("decodes a base64-encoded JSON body", async () => {
  const handler = loadHandler({
    BOT_TOKEN: "test-token-not-a-real-credential",
    WEBHOOK_SECRET: "test-secret"
  });
  const response = await handler({
    httpMethod: "POST",
    headers: { "x-telegram-bot-api-secret-token": "test-secret" },
    body: Buffer.from("{}").toString("base64"),
    isBase64Encoded: true
  });

  assert.equal(response.statusCode, 200);
  assert.equal(response.body, "OK");
});

test("returns service unavailable when bot configuration is incomplete", async () => {
  const handler = loadHandler();
  const response = await handler({
    httpMethod: "POST",
    headers: {},
    body: "{}"
  });

  assert.equal(response.statusCode, 503);
  assert.match(response.body, /configuration is incomplete/i);
});

test("Netlify adapter keeps free-text order intake disabled by default", async () => {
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
    const handler = loadHandler({
      BOT_TOKEN: "test-token-not-a-real-credential",
      ADMIN_CHAT_ID: "777",
      WEBHOOK_SECRET: "test-secret"
    });
    const response = await handler({
      httpMethod: "POST",
      headers: { "x-telegram-bot-api-secret-token": "test-secret" },
      body: JSON.stringify({
        message: {
          chat: { id: 42 },
          text: "Тестовая заявка без включённого приёма"
        }
      })
    });

    assert.equal(response.statusCode, 200);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].chat_id, 42);
    assert.match(calls[0].text, /приём заявок временно не подключён или отключён/i);
  } finally {
    global.fetch = previousFetch;
  }
});
