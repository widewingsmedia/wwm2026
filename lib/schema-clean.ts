// Strips self-rated review markup from JSON-LD before it is rendered.
//
// The schema scraped from the old wide-wings.ae (lib/seo/old-site-data.json)
// carries Product nodes with an AggregateRating (e.g. 4.9 from 120 reviews)
// and sample Review nodes on many pages. Google does not allow a business to
// mark up reviews of itself, so these are removed everywhere: Product and
// Review nodes are dropped, and any aggregateRating / review property is
// deleted from the nodes that remain.

const DROP_TYPES = new Set(['Product', 'Review', 'AggregateRating']);
const DROP_KEYS = new Set(['aggregateRating', 'review', 'reviews']);

function hasDroppedType(node: unknown): boolean {
  if (!node || typeof node !== 'object' || Array.isArray(node)) return false;
  const t = (node as Record<string, unknown>)['@type'];
  return Array.isArray(t) ? t.some(x => DROP_TYPES.has(String(x))) : DROP_TYPES.has(String(t));
}

function clean(value: unknown): unknown {
  if (Array.isArray(value)) return value.filter(v => !hasDroppedType(v)).map(clean);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      if (DROP_KEYS.has(k) || hasDroppedType(v)) continue;
      out[k] = clean(v);
    }
    return out;
  }
  return value;
}

export function cleanSchemaBlock(block: Record<string, unknown>): Record<string, unknown> | null {
  if (hasDroppedType(block)) return null;
  return clean(block) as Record<string, unknown>;
}

export function cleanSchemaBlocks(blocks: Record<string, unknown>[]): Record<string, unknown>[] {
  return blocks.map(cleanSchemaBlock).filter((b): b is Record<string, unknown> => b !== null);
}
