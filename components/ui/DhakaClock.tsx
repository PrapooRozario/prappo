"use client";

import { useEffect, useState } from "react";

export function DhakaClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        setTime(formatted.toUpperCase());
      } catch {
        setTime("");
      }
    };
    format();
    const id = window.setInterval(format, 30000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return null;

  return (
    <span className="font-mono text-[12px] tabular-nums" style={{ color: "var(--theme-muted)" }}>
      Dhaka · {time}
    </span>
  );
}
