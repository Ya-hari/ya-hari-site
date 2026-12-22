/**
 * Works の OGP 画像（GitHub）を配信するホスト。next.config.ts がこれを最適化の対象として許可する。
 * ここにないホストの画像は、next/image で最適化せずにそのまま表示する（isOptimizable）。
 * next.config.ts から読み込むので、ほかのモジュールを import しないこと。
 */
export const GITHUB_IMAGE_HOSTS = ["opengraph.githubassets.com", "repository-images.githubusercontent.com"];

export function isOptimizable(src: string) {
  try {
    return GITHUB_IMAGE_HOSTS.includes(new URL(src).hostname);
  } catch {
    return false;
  }
}
