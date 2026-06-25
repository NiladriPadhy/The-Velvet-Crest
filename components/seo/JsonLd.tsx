interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
  id: string;
}

/**
 * Injects JSON-LD structured data into the static HTML for crawlers. Rendered as
 * a plain non-executing application/ld+json script tag so it is present in the
 * exported HTML without client-side scripting.
 */
export function JsonLd({ data, id }: JsonLdProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
