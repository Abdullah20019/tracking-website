const methods = new Map([
  ["/api/health", "GET"],
  ["/api/couriers", "GET"],
  ["/api/track", "POST"],
  ["/api/bulk-track", "POST"],
]);

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!pathname.startsWith("/api/")) {
      const target = new URL(request.url);
      if (pathname !== "/" && pathname.endsWith("/")) {
        target.pathname = pathname.replace(/\/+$/, "");
        return Response.redirect(target.href, 308);
      }
      const asset = await env.ASSETS.fetch(request);
      if (!target.hostname.endsWith(".pages.dev")) return asset;
      const response = new Response(asset.body, asset);
      response.headers.set("X-Robots-Tag", "noindex");
      return response;
    }
    const method = methods.get(pathname);
    const error = (status, detail) =>
      Response.json(
        { detail },
        {
          status,
          headers: { "Cache-Control": "no-store" },
        },
      );
    if (!method) return error(404, "Unknown endpoint.");
    if (method !== request.method) return error(405, "Method not allowed.");
    if (
      method === "POST" &&
      request.headers.get("Origin") &&
      request.headers.get("Origin") !== new URL(request.url).origin
    ) {
      return error(403, "Invalid origin.");
    }
    if (Number(request.headers.get("Content-Length")) > 8192)
      return error(413, "Request too large.");
    const headers = new Headers({ Accept: "application/json" });
    if (env.BACKEND_SHARED_SECRET)
      headers.set("X-Shared-Secret", env.BACKEND_SHARED_SECRET);
    if (request.headers.has("Origin"))
      headers.set("Origin", request.headers.get("Origin"));
    let body;
    if (method === "POST") {
      headers.set("Content-Type", "application/json");
      try {
        body = JSON.stringify(await request.json());
      } catch {
        return error(400, "Invalid JSON.");
      }
    }
    try {
      const base = env.BACKEND_BASE_URL || "https://api.paktrack.xyz";
      const ip = request.headers.get("CF-Connecting-IP");
      if (ip && env.TRACKING) headers.set("X-Client-IP", ip);
      const send = env.TRACKING ? env.TRACKING.fetch.bind(env.TRACKING) : fetch;
      const response = await send(new URL(pathname.slice(4), base).href, {
        method,
        headers,
        body,
        redirect: "error",
        signal: AbortSignal.timeout(15000),
      });
      return Response.json(await response.json(), {
        status: response.status,
        headers: { "Cache-Control": "no-store" },
      });
    } catch {
      return error(502, "Unable to reach the tracking service right now.");
    }
  },
};
