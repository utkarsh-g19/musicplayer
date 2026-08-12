"use client";

import { useEffect, useState } from "react";

// There's no real backend here — this drifts gently around a base number
// so the room feels lived-in rather than static. Swap for a real
// presence count (websocket / edge KV) if this ever needs to be true.
export default function ListenerCount() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const base = 120 + Math.floor(Math.random() * 40);
    setCount(base);
    const id = setInterval(() => {
      setCount((c) => {
        if (c === null) return base;
        const drift = Math.floor(Math.random() * 5) - 2;
        return Math.max(30, c + drift);
      });
    }, 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center gap-1.5 text-[13px] text-dusk-50/80 drop-shadow-sm">
      <span className="relative flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-marigold-400/70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-marigold-400" />
      </span>
      <span className="tabular-nums">{count ?? "—"}</span>
      <span className="text-dusk-50/50">listening</span>
    </div>
  );
}
