import { error } from '@sveltejs/kit';
import { TOOLS, toolBySlug } from '#lib/data/tools.js';

// Prerender one page per tool.
export const entries = () => TOOLS.map((t) => ({ slug: t.slug }));

export function load({ params }) {
  const tool = toolBySlug[params.slug];
  if (!tool) error(404, 'Not found');
  return { tool };
}
