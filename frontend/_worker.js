const methods = new Map([
  ['/api/couriers', 'GET'],
  ['/api/track', 'POST'],
  ['/api/bulk-track', 'POST'],
])

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url)
    if (!pathname.startsWith('/api/')) return env.ASSETS.fetch(request)
    const method = methods.get(pathname)
    const error = (status, detail) => Response.json({ detail }, {
      status, headers: { 'Cache-Control': 'no-store' },
    })
    if (!method) return error(404, 'Unknown endpoint.')
    if (method !== request.method) return error(405, 'Method not allowed.')
    const headers = new Headers({ Accept: 'application/json' })
    if (env.BACKEND_SHARED_SECRET) headers.set('X-Shared-Secret', env.BACKEND_SHARED_SECRET)
    if (request.headers.has('Origin')) headers.set('Origin', request.headers.get('Origin'))
    let body
    if (method === 'POST') {
      headers.set('Content-Type', 'application/json')
      try {
        body = JSON.stringify(await request.json())
      } catch {
        return error(400, 'Invalid JSON.')
      }
    }
    try {
      const base = env.BACKEND_BASE_URL || 'https://api.paktrack.xyz'
      const response = await fetch(new URL(pathname.slice(4), base), {
        method, headers, body, redirect: 'error', signal: AbortSignal.timeout(15000),
      })
      return Response.json(await response.json(), {
        status: response.status, headers: { 'Cache-Control': 'no-store' },
      })
    } catch {
      return error(502, 'Unable to reach the tracking service right now.')
    }
  },
}
