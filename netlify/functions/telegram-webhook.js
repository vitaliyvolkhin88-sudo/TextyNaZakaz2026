"use strict";

const webhook = require("../../api/webhook.js");

const MAX_BODY_BYTES = 256 * 1024;
const TEXT_HEADERS = {
  "content-type": "text/plain; charset=utf-8",
  "cache-control": "no-store"
};

function reply(statusCode, body) {
  return {
    statusCode,
    headers: TEXT_HEADERS,
    body: String(body ?? "")
  };
}

function normalizeHeaders(headers) {
  return Object.fromEntries(
    Object.entries(headers || {}).map(([name, value]) => [name.toLowerCase(), value])
  );
}

function parseEventBody(event) {
  if (typeof event.body !== "string" || event.body.length === 0) {
    throw Object.assign(new Error("Missing JSON request body"), { statusCode: 400 });
  }

  let raw = event.body;
  if (event.isBase64Encoded) {
    raw = Buffer.from(raw, "base64").toString("utf8");
  }

  if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
    throw Object.assign(new Error("Request body is too large"), { statusCode: 413 });
  }

  try {
    return JSON.parse(raw);
  } catch {
    throw Object.assign(new Error("Invalid JSON request body"), { statusCode: 400 });
  }
}

exports.handler = async function handler(event) {
  const method = String(event.httpMethod || "GET").toUpperCase();

  if (method !== "GET" && method !== "POST") {
    return reply(405, "Method Not Allowed");
  }

  let body = {};
  if (method === "POST") {
    try {
      body = parseEventBody(event);
    } catch (error) {
      return reply(error.statusCode || 400, error.message);
    }
  }

  const req = {
    method,
    headers: normalizeHeaders(event.headers),
    body
  };

  let statusCode = 200;
  let responseBody = "";
  const res = {
    status(code) {
      statusCode = code;
      return this;
    },
    send(value) {
      responseBody = String(value ?? "");
      return this;
    }
  };

  try {
    await webhook(req, res);
  } catch {
    return reply(500, "Internal Server Error");
  }

  return reply(statusCode, responseBody);
};
