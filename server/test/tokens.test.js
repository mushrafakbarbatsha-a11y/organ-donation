const test = require("node:test");
const assert = require("node:assert/strict");
const { createRawToken, hashToken } = require("../utils/tokens");

test("createRawToken creates independent 64-character hexadecimal tokens", () => {
  const first = createRawToken();
  const second = createRawToken();

  assert.match(first, /^[a-f0-9]{64}$/);
  assert.match(second, /^[a-f0-9]{64}$/);
  assert.notEqual(first, second);
});

test("hashToken produces a stable SHA-256 digest", () => {
  const token = "example-token";

  assert.equal(hashToken(token), hashToken(token));
  assert.equal(
    hashToken(token),
    "4d1566a1d7df42a8517456d60ea06ed284e535cfe4c956aa6ee172dbcdf945f7"
  );
});
