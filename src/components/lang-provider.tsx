"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { content, type Lang } from "@/lib/content";

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (typeof content)[Lang] };
const LangContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "lang";
const listeners = new Set<() => void>();
let current: Lang | null = null;

function readSaved(): Lang {
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ja";
  } catch {
    return "ja";
  }
}

/** 保存した言語を読む。別のタブで変えたときも追従する */
function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    current = readSaved();
    onChange();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onStorage);
  };
}

const getSnapshot = () => (current ??= readSaved());

export function LangProvider({ children }: { children: React.ReactNode }) {
  // サーバーでは保存した言語が分からないので、ハイドレーションまでは日本語で描く
  const lang = useSyncExternalStore(subscribe, getSnapshot, (): Lang => "ja");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    current = l;
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
    listeners.forEach((notify) => notify());
  }, []);

  return (
    <LangContext.Provider value={{ lang, setLang, t: content[lang] }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within LangProvider");
  return ctx;
}
