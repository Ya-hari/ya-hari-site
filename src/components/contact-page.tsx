"use client";

import { useState } from "react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import { EMAIL, GITHUB, X_URL } from "@/lib/content";

const field =
  "w-full border border-foreground bg-transparent px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function ContactPage() {
  const { t } = useLang();
  const c = t.contact;
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} <${form.email}>`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <PageShell>
      <SectionHeading title="CONTACT" index="07" />

      <a
        data-reveal
        href={`mailto:${EMAIL}`}
        className="mt-10 block text-[clamp(2rem,8.5vw,8rem)] leading-none font-bold tracking-tight break-all underline-offset-8 hover:underline"
      >
        {EMAIL}
      </a>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.4fr]">
        <ul className="border-t border-foreground self-start">
          {[
            ["GitHub", GITHUB],
            ["X", X_URL],
          ].map(([label, href]) => (
            <li key={label} data-reveal className="border-b border-foreground">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between py-4 text-2xl font-bold hover:underline underline-offset-4"
              >
                {label}
                <span className="font-mono text-xs font-normal">{href.replace("https://", "")}</span>
              </a>
            </li>
          ))}
        </ul>

        <form data-reveal onSubmit={onSubmit} className="space-y-5">
          <label className="block space-y-2">
            <span className="font-mono text-xs">{c.form.name}</span>
            <input
              required
              className={field}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="block space-y-2">
            <span className="font-mono text-xs">{c.form.email}</span>
            <input
              required
              type="email"
              className={field}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="block space-y-2">
            <span className="font-mono text-xs">{c.form.message}</span>
            <textarea
              required
              rows={6}
              className={field}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <div className="flex items-center gap-4">
            <Button type="submit">{c.form.send}</Button>
            <span className="text-xs">{c.note}</span>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
