import test from "node:test";
import assert from "node:assert/strict";
import worker from "./_worker.js";

for (const route of ["track", "bulk-track", "couriers"]) {
  test(route, async (t) => {
    const method = route === "couriers" ? "GET" : "POST";
    const body = method === "POST" ? '{"trackingNumber":"TEST"}' : undefined;
    const upstream = t.mock.method(globalThis, "fetch", async () =>
      Response.json({ success: true }),
    );
    const response = await worker.fetch(
      new Request("https://example.org/api/" + route, { method, body }),
      {
        BACKEND_SHARED_SECRET: "test",
      },
    );
    const [url, options] = upstream.mock.calls[0].arguments;
    assert.equal(new URL(url).href, "https://api.paktrack.xyz/" + route);
    assert.equal(options.headers.get("X-Shared-Secret"), "test");
    assert.equal(options.method, method);
    assert.equal(options.body, body);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    assert.deepEqual(await response.json(), { success: true });
  });
}
test("normalize trailing slash without losing query", async () => {
  const r = await worker.fetch(
    new Request("https://example.org/tcs-tracking/?a=b"),
    {},
  );
  assert.equal(r.status, 308);
  assert.equal(
    r.headers.get("location"),
    "https://example.org/tcs-tracking?a=b",
  );
});
test("preview respects 404 and cannot be indexed", async () => {
  const r = await worker.fetch(new Request("https://test.pages.dev/bad"), {
    ASSETS: { fetch: () => new Response("missing", { status: 404 }) },
  });
  assert.equal(r.status, 404);
  assert.equal(r.headers.get("X-Robots-Tag"), "noindex");
});
test('status rejects unknown hosts before any external check',async t=>{
const f=t.mock.method(globalThis,'fetch',async()=>Response.json({}))
const r=await worker.fetch(new Request('https://test.pages.dev/api/status?carrier=https://example.com'),{})
assert.equal(r.status,400)
assert.equal(f.mock.calls.length,0)
})
test('status checks only the public page with no user input',async t=>{
const f=t.mock.method(globalThis,'fetch',async()=>new Response('OK'))
const r=await worker.fetch(new Request('https://test.pages.dev/api/status?carrier=tcs&private=test'),{})
assert.equal(f.mock.calls[0].arguments[0],'https://www.tcsexpress.com/')
assert.equal((await r.json()).reachable,true)
})
