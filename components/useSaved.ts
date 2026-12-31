"use client";
import { useEffect, useState } from "react";

const KEY = "pushpanjali-saved";

export function useSaved() {
  const [saved, setSaved] = useState<string[]>([]);
  useEffect(() => {
    try {
      const value = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(value)) setSaved(value);
    } catch {}
  }, []);
  const toggle = (id: string) =>
    setSaved((list) => {
      const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  return { saved, toggle };
}
