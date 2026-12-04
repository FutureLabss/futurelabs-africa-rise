import type { MetadataRoute } from 'next';
import { posts, postPath } from '@/lib/blog';
import { supabase } from '@/integrations/supabase/client';
import { SITE_URL } from '@/lib/seo';
import { PRODUCTS, pricingPath } from '@/data/products';

// Built once at deploy time (static export); new events appear after the next rebuild.
export const dynamic = 'force-static';

type Entry = MetadataRoute.Sitemap[number];
const page = (path: string, changeFrequency: Entry['changeFrequency'], priority: number): Entry => ({
  url: `${SITE_URL}${path}`,
  changeFrequency,
  priority,
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [
    page('/', 'weekly', 1),
    ...['/about', '/academy', '/startups', '/studio', '/moju', '/precut', '/research-labs', '/government', '/enterprise', '/partner', '/contact'].map((p) =>
      page(p, 'monthly', 0.8)
    ),
    ...PRODUCTS.filter((p) => p.pricing).map((p) => page(pricingPath(p.id), 'monthly', 0.7)),
    page('/innovation-hub-akwa-ibom', 'monthly', 0.9),
    page('/best-innovation-hubs-akwa-ibom', 'monthly', 0.8),
    page('/best-emerging-innovation-hubs-nigeria', 'monthly', 0.8),
    page('/top-innovation-hubs-nigeria', 'monthly', 0.8),
    page('/coworking-space-ikot-ekpene', 'monthly', 0.8),
    page('/events', 'weekly', 0.8),
    page('/privacy', 'yearly', 0.3),
    page('/blog', 'weekly', 0.8),
    page('/case-studies', 'monthly', 0.8),
    ...['/manifesto', '/network', '/ai-fellowship', '/vibecode', '/apply-to-teach', '/community', '/resources', '/register', '/youth-collaboration', '/program-details'].map((p) =>
      page(p, 'monthly', 0.6)
    ),
    ...posts.map((p) => {
      const date = new Date(p.date);
      return { ...page(postPath(p), 'yearly', 0.6), ...(isNaN(+date) ? {} : { lastModified: date }) };
    }),
  ];

  // Event pages come from Supabase; the sitemap still builds if it is unreachable.
  try {
    const { data } = await supabase.from('events').select('slug, updated_at').abortSignal(AbortSignal.timeout(5000));
    for (const e of data ?? []) {
      entries.push({ ...page(`/events/${e.slug}`, 'weekly', 0.6), lastModified: new Date(e.updated_at) });
    }
  } catch {
    /* keep static entries */
  }

  return entries;
}
