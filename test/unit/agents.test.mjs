import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";

const store = new Map();
globalThis.localStorage = {
  getItem: (k) => store.get(k) ?? null,
  setItem: (k, v) => void store.set(k, String(v)),
  removeItem: (k) => void store.delete(k),
};

const { agentRepository: repo, AGENT_TYPES } = await import("../../lib/agents.ts");
const input = { name: "Zed", type: "Sales Agent", description: "d", instructions: "i", personality: "Friendly", language: "Uzbek", welcome: "w", goals: "g" };

beforeEach(() => store.clear());

test("shows four sample agents before anything is saved", async () => {
  const agents = await repo.list();
  assert.deepEqual(agents.map((a) => a.name), ["Nova", "Atlas", "Echo", "Sage"]);
  assert.ok(agents.every((a) => AGENT_TYPES.includes(a.type)));
});

test("create puts an active agent first with a unique id", async () => {
  await repo.create(input);
  await repo.create(input);
  const [first, second] = await repo.list();
  assert.equal(first.name, "Zed");
  assert.equal(first.active, true);
  assert.equal(first.conversations, 0);
  assert.notEqual(first.id, second.id);
});

test("update changes only the chosen agent", async () => {
  await repo.update("nova", { name: "Nova 2", active: false });
  const agents = await repo.list();
  assert.equal(agents[0].name, "Nova 2");
  assert.equal(agents[0].active, false);
  assert.equal(agents[1].name, "Atlas");
});

test("remove deletes one agent and reset restores the samples", async () => {
  await repo.remove("nova");
  assert.equal((await repo.list()).length, 3);
  await repo.reset();
  assert.equal((await repo.list()).length, 4);
});

test("removing every agent does not bring the samples back", async () => {
  for (const { id } of await repo.list()) await repo.remove(id);
  assert.deepEqual(await repo.list(), []);
});

test("damaged saved data is rejected, not silently replaced", async () => {
  for (const bad of ["{broken", '{"a":1}', '[{"id":1}]']) {
    store.set("aiw.agents.v1", bad);
    await assert.rejects(repo.list());
    assert.equal(store.get("aiw.agents.v1"), bad);
  }
});
