"use client";

import { useState } from "react";

export function Counter() {
  const [count, setCount] = useState(0);
  return (
    <main>
      <h2>SPA Counter</h2>
      <div>
        Count: <span>{count}</span>
      </div>
      <button id="inc" onClick={() => setCount((count) => count + 1)}>
        +
      </button>
    </main>
  );
}
