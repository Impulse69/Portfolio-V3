"use client";

import { useEffect, useState } from "react";

type Choice = "allow" | "decline";
type Clarity = (...args: unknown[]) => void;
const key = "portfolio-analytics-choice";

function startClarity() {
  if (window.location.hostname !== "isaacasamoah.com") return;
  const host = window as Window & { clarity?: Clarity };
  if (host.clarity) return;
  const queue: unknown[][] = [];
  host.clarity = Object.assign((...args: unknown[]) => { queue.push(args); }, { q: queue });
  host.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.clarity.ms/tag/zvct90nzsb";
  document.head.appendChild(tag);
}

export function AnalyticsPreferences() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (window.location.hostname !== "isaacasamoah.com") return;
    const init = () => {
      let saved: string | null = null;
      try { saved = localStorage.getItem(key); } catch {}
      if (saved === "allow") startClarity();
      setOpen(saved !== "allow" && saved !== "decline");
      setReady(true);
    };
    const frame = requestAnimationFrame(init);
    return () => cancelAnimationFrame(frame);
  }, []);

  function choose(choice: Choice) {
    try { localStorage.setItem(key, choice); } catch {}
    setOpen(false);
    if (choice === "allow") {
      startClarity();
    } else {
      const host = window as Window & { clarity?: Clarity };
      if (host.clarity) {
        host.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "denied" });
        window.location.reload();
      }
    }
  }

  if (!ready) return null;
  return (
    <aside data-clarity-mask="true" aria-label="Analytics privacy" className="relative z-[100] mx-auto flex w-full max-w-6xl justify-end px-4 pb-4 text-xs">
      <button type="button" onClick={() => setOpen(true)} className="rounded px-2 py-1 underline underline-offset-4">Analytics preferences</button>
      {open && (
        <section aria-label="Optional website analytics" className="fixed bottom-4 left-4 right-4 max-w-sm rounded-xl border border-neutral-400 bg-white p-4 text-neutral-900 shadow-lg dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 sm:left-auto">
          <h2 className="font-semibold">Optional website analytics</h2>
          <p className="mt-2 leading-relaxed">If you opt in, Microsoft Clarity uses cookies, heatmaps and session recordings to help improve this portfolio. You can change your choice anytime in Analytics preferences. <a className="underline" href="https://www.microsoft.com/privacy/privacystatement">Microsoft privacy statement</a>.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("decline")} className="rounded-md border border-current px-3 py-2">Decline</button>
            <button type="button" onClick={() => choose("allow")} className="rounded-md border border-current px-3 py-2">Allow analytics</button>
          </div>
        </section>
      )}
    </aside>
  );
}
