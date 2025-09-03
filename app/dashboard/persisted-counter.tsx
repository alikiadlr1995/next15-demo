"use client"
import { useState } from "react";

export default function PersistedCounter() {
  const [n, setN] = useState(0);
  return (
    <button onClick={() => setN(n + 1)} className="px-3 py-2 rounded-lg border">
      Counter در layout (حفظ می‌شود): {n}
    </button>
  );
}
