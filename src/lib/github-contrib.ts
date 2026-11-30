// GitHub の草（コントリビューション）を公開エンドポイントから取得する。トークン不要・サーバー側のみ。
export type ContribDay = { date: string; level: 0 | 1 | 2 | 3 | 4; count: number };
export type Contributions = { total?: number; days: ContribDay[]; profileUrl: string };

export async function getContributions(user: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(user)}/contributions`, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const html = await res.text();

    // ツールチップ文（"3 contributions on ..." / "No contributions on ..."）を id で引く
    const counts = new Map<string, number>();
    for (const m of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>\s*([^<]*?)\s*<\/tool-tip>/g)) {
      const n = /^(\d[\d,]*)\s+contribution/.exec(m[2]);
      counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
    }

    const days: ContribDay[] = [];
    for (const m of html.matchAll(/<td\b[^>]*>/g)) {
      const tag = m[0];
      const date = /data-date="([^"]+)"/.exec(tag)?.[1];
      const level = /data-level="(\d)"/.exec(tag)?.[1];
      const id = /\sid="([^"]+)"/.exec(tag)?.[1];
      if (!date || level === undefined) continue;
      days.push({ date, level: Number(level) as ContribDay["level"], count: (id && counts.get(id)) || 0 });
    }
    if (days.length === 0) return null;
    days.sort((a, b) => a.date.localeCompare(b.date));

    const total = /([\d,]+)\s+contributions\s+in\s+the\s+last\s+year/.exec(html)?.[1];
    return {
      total: total ? Number(total.replace(/,/g, "")) : undefined,
      days,
      profileUrl: `https://github.com/${user}`,
    };
  } catch {
    return null;
  }
}
