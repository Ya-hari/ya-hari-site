export const THEME_STORAGE_KEY = "theme";

/**
 * 最初の描画より前に html.dark を付ける（layout の <head> に埋め込む）。
 * 保存した選択があればそれを、なければ OS の設定に従う。
 * "use client" のファイルから export すると Server Component には文字列として届かないので、ここに置く。
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})()`;
