import test from 'node:test'
import assert from 'node:assert/strict'
import worker from './_worker.js'

for (const route of ['track', 'bulk-track', 'couriers']) {
  test(route, async t => {
    const method = route === 'couriers' ? 'GET' : 'POST'
    const body = method === 'POST' ? '{"trackingNumber":"TEST"}' : undefined
    const upstream = t.mock.method(globalThis, 'fetch', async () => Response.json({ success: true }))
    const response = await worker.fetch(new Request('https://example.org/api/' + route, { method, body }), {
      BACKEND_SHARED_SECRET: 'test',
    })
    const [url, options] = upstream.mock.calls[0].arguments
    assert.equal(new URL(url).href, 'https://api.paktrack.xyz/' + route)
    assert.equal(options.headers.get('X-Shared-Secret'), 'test')
    assert.equal(options.method, method)
    assert.equal(options.body, body)
    assert.equal(response.headers.get('Cache-Control'), 'no-store')
    assert.deepEqual(await response.json(), { success: true })
  })
}
