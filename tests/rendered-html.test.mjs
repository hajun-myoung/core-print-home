import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import test from "node:test";
import next from "next";

test("renders the Korean CorePrint homepage from the local Next build", async (t) => {
  const app = next({ dev: false });
  await app.prepare();
  const server = createServer(app.getRequestHandler());
  t.after(async () => {
    server.close();
    await app.close();
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^text\/html\b/);
  const html = await response.text();
  assert.match(html, /<html lang="ko"/);
  assert.match(html, /<h1>CorePrint<\/h1>/);
  assert.match(html, /<h2>COREGEN<\/h2>/);
  assert.match(html, /화면상 인쇄 면적 감소율/);
  assert.match(html, /href="mailto:/);
  for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
    assert.ok(html.includes(`id="${id}"`), `Missing link target #${id}`);
  }
});
