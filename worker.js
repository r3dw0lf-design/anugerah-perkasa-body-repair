// Serves the static files and adds security headers to every response.
const HEADERS = {
  "Content-Security-Policy": "default-src 'self'; script-src 'self' https://static.cloudflareinsights.com 'sha256-qOhFsq0QMV2REqNwk5hGH5bZE9SkX6gt6yeyKdYPv+U='; style-src 'self'; img-src 'self' https://images.pexels.com data:; font-src 'self'; frame-src https://www.google.com; connect-src 'self' https://cloudflareinsights.com; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "Strict-Transport-Security": "max-age=31536000"
};

export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const h = new Headers(res.headers);
    for (const [k, v] of Object.entries(HEADERS)) h.set(k, v);
    const p = new URL(request.url).pathname;
    if (res.status < 400 && (p.startsWith("/fonts/") || p.startsWith("/icons/"))) h.set("Cache-Control", "public, max-age=31536000, immutable");
    // Caching: pages 5 min, styles and scripts 1 hour. A visitor may see the old copy once more while it refreshes.
    else if (res.status < 400 && ["/", "/privacy"].includes(p)) h.set("Cache-Control", "public, max-age=300, stale-while-revalidate=86400");
    else if (res.status < 400 && /\.(css|js)$/.test(p)) h.set("Cache-Control", "public, max-age=3600, stale-while-revalidate=86400");
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }
};
