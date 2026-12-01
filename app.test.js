const test = require("node:test");
const assert = require("node:assert");
const { app } = require("../server");

let server, base;

test.before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = "http://127.0.0.1:" + server.address().port;
});

test.after(() => server.close());

test("serves the task page", async () => {
  const res = await fetch(base + "/");
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Student Task Management System/);
});

test("health endpoint reports ok", async () => {
  const res = await fetch(base + "/api/health");
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, "ok");
});