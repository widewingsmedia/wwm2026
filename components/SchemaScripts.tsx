import { cleanSchemaBlocks } from '@/lib/schema-clean';

// Renders one or more JSON-LD <script> blocks. Data source: lib/schema.ts.
// Self-rated review markup is stripped first (see lib/schema-clean.ts).
export default function SchemaScripts({ blocks }: { blocks: Record<string, unknown>[] }) {
  return (
    <>
      {cleanSchemaBlocks(blocks).map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}
    </>
  );
}
