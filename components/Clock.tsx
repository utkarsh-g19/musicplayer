"use client";

import { useEffect, useState } from "react";

export default function Clock() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000 * 30);
    return () => clearInterval(id);
  }, []);

  // Render nothing until mounted so the server/client markup matches
  // (a live clock can't be rendered server-side without a hydration mismatch).
  if (!now) return <span className="text-[13px] tabular-nums text-dusk-50/70">&nbsp;</span>;

  const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <span className="text-[13px] tabular-nums text-dusk-50/80 drop-shadow-sm">
      {time}
    </span>
  );
}
