/**
 * Proxies futurelabs.africa/api/* to Supabase, as netlify.toml did, so installed
 * FutureLabs AI SEO Pro sites, briefing sign-ups and lead forms keep working.
 * Everything else is a static asset and never reaches this Worker.
 */
const SUPABASE = 'https://xgemmlbsmmqwysatmbvz.supabase.co';

/** [path prefix or exact path, Supabase target]; a trailing "/" means "and everything below". */
const ROUTES: [string, string][] = [
  ['/api/license', '/functions/v1/license'],
  ['/api/briefing-signup', '/functions/v1/briefing-signup'],
  ['/api/briefing-unsubscribe', '/functions/v1/briefing-unsubscribe'],
  ['/api/lead-intake', '/functions/v1/lead-intake'],
  ['/api/lead-book/', '/functions/v1/lead-book/'],
  ['/api/storage/object/sign/pro-downloads/', '/storage/v1/object/sign/pro-downloads/'],
  ['/api/storage/object/sign/briefings/', '/storage/v1/object/sign/briefings/'],
];

function target(pathname: string): string | null {
  for (const [from, to] of ROUTES) {
    if (from.endsWith('/') ? pathname.startsWith(from) : pathname === from) {
      return to + pathname.slice(from.length);
    }
  }
  return null;
}

export default {
  async fetch(request: Request, env: { ASSETS: { fetch(request: Request): Promise<Response> } }): Promise<Response> {
    const url = new URL(request.url);
    const path = target(url.pathname);
    if (!path) return env.ASSETS.fetch(request);

    const upstream = new URL(path + url.search, SUPABASE);
    const headers = new Headers(request.headers);
    headers.delete('host');
    const response = await fetch(upstream, {
      method: request.method,
      headers,
      body: ['GET', 'HEAD'].includes(request.method) ? undefined : request.body,
      redirect: 'manual',
    });

    // Gated files must not be indexed, or search engines would bypass the form.
    if (url.pathname.startsWith('/api/storage/')) {
      const out = new Response(response.body, response);
      out.headers.set('X-Robots-Tag', 'noindex, nofollow');
      return out;
    }
    return response;
  },
};
