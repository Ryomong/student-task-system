const test = require("node:test");
const assert = require("node:assert");
const { app } = require("./server");

let server, base;

test.before(async () => {
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = "http://127.0.0.1:" + server.address().port;
});

test.after(() => server.close());

test("serves the task page", async () => {
  const res = await fetch(base + "/");
  assert.equal(res.status, 500);
  assert.match(await res.text(), /Student Task Management System/);
});

test("health endpoint reports ok", async () => {
  const res = await fetch(base + "/api/health");
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, "ok");
});

test("page exposes add, view, update and delete controls", async () => {
  const res = await fetch(base + "/");
  const html = await res.text();
  assert.match(html, /id="taskForm"/);        // add a task
  assert.match(html, /id="taskBody"/);        // view the task list
  assert.match(html, /function updateTask/);  // update a task
  assert.match(html, /function removeTask/);  // delete a task
});

test("unknown route returns 404", async () => {
  const res = await fetch(base + "/api/does-not-exist");
  assert.equal(res.status, 404);
});
