"use client";

import { useSyncExternalStore } from "react";

/**
 * NICT「JST Clock」（https://www.nict.go.jp/JST/JST5.html）が使っている時刻サーバー。
 * ?<送信時刻(秒)> を付けて呼ぶと、it（送った時刻）と st（サーバーの時刻）を秒で返す。CORS は * 。
 */
const SERVERS = [
  "https://3fe5a5f690efc790d4764f1c528a4ebb89fa4168.nict.go.jp/cgi-bin/json",
  "https://67495dde3b39c2991829589f0101ab7a035eecf5.nict.go.jp/cgi-bin/json",
  "https://08a08e3a6edef4ba7a0c055a42d8e1ba2597f2b5.nict.go.jp/cgi-bin/json",
];

const format = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

/** PC の時計に足すと日本標準時になる量（ミリ秒）。同期できるまでは 0（PC の時計のまま） */
let offset = 0;
let synced = false;
let syncStarted = false;
const listeners = new Set<() => void>();
let timer: ReturnType<typeof setInterval> | undefined;

const notify = () => listeners.forEach((l) => l());

/** JST Clock と同じ求め方：往復の真ん中の時刻と、サーバーの時刻の差を PC の時計のずれとみなす */
async function sync() {
  for (const url of SERVERS) {
    try {
      const sent = Date.now();
      const res = await fetch(`${url}?${(sent / 1000).toFixed(3)}`, {
        cache: "no-store",
        signal: AbortSignal.timeout(3000),
      });
      const received = Date.now();
      const json: { st?: number } = await res.json();
      if (!res.ok || typeof json.st !== "number") continue;
      offset = json.st * 1000 - (sent + received) / 2;
      synced = true;
      notify();
      return;
    } catch {
      // 次のサーバーを試す。全部だめなら PC の時計のまま表示する
    }
  }
}

/** 1秒ごとに再描画させる。最初の購読でだけ NICT と同期する（ページ遷移では作り直さない） */
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  timer ??= setInterval(notify, 1000);
  if (!syncStarted) {
    syncStarted = true;
    void sync();
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0) {
      clearInterval(timer);
      timer = undefined;
    }
  };
}

const getTime = () => format.format(Date.now() + offset);
const getSynced = () => synced;

/** 東京の現在時刻（秒まで）。NICT の日本標準時に合わせる。サーバーでは --:--:-- を出す */
export function TokyoClock() {
  const time = useSyncExternalStore(subscribe, getTime, () => "--:--:--");
  const isSynced = useSyncExternalStore(subscribe, getSynced, () => false);

  return (
    <p
      className="tabular-nums"
      title={isSynced ? "日本標準時（NICT）に同期済み" : "PC の時計で表示中"}
    >
      <span className="opacity-60">TOKYO</span> <time>{time}</time>
    </p>
  );
}
