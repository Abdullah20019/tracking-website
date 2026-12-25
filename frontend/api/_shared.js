// Keep the existing domain working until DNS moves to Cloudflare.
export async function proxyJson(req, res, path, method) {
  if (req.method !== method) return res.status(405).json({ detail: 'Method not allowed.' })
  res.setHeader('Cache-Control', 'no-store')
  try {
    const response = await fetch('https://paktrack-xyz.pages.dev/api' + path, {
      method,
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: method === 'GET' ? undefined : JSON.stringify(req.body ?? {}),
      redirect: 'error',
      signal: AbortSignal.timeout(18000),
    })
    const data = await response.json()
    return res.status(response.status).json(data)
  } catch {
    return res.status(502).json({ detail: 'Unable to reach the tracking service right now.' })
  }
}
