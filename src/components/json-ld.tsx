/**
 * 構造化データ（JSON-LD）の <script>。
 * JSON.stringify は HTML を無害化しないので、< を \u003c に置き換えて </script> での抜け出しを防ぐ。
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
