// Needs a production build first: npm run build
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createServer } from "node:net";
import { after, before, test } from "node:test";

let server, base;

const freePort = () => new Promise((resolve) => {
  const s = createServer().listen(0, () => { const { port } = s.address(); s.close(() => resolve(port)); });
});

before(async () => {
  const port = await freePort();
  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], { stdio: "ignore" });
  for (let i = 0; i < 100; i++) {
    if (server.exitCode !== null) break;
    try { await fetch(base); return; } catch { await new Promise((r) => setTimeout(r, 200)); }
  }
  throw new Error("The server did not start. Run `npm run build` first.");
});

after(() => server?.kill());

const pages = {
  "/": "Your AI Workforce",
  "/login": "Welcome Back",
  "/signup": "Create Account",
  "/dashboard": "Leads performance",
  "/dashboard/agents": "Loading agents",
  "/dashboard/conversations": "Conversations",
  "/dashboard/leads": "Leads",
  "/dashboard/appointments": "Appointments",
  "/dashboard/analytics": "Analytics",
  "/dashboard/settings": "Workspace name",
};

for (const [path, text] of Object.entries(pages)) {
  test(`GET ${path} renders`, async () => {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    assert.ok((await response.text()).includes(text), `"${text}" not found`);
  });
}

test("unknown routes return 404", async () => {
  assert.equal((await fetch(`${base}/does-not-exist`)).status, 404);
});
