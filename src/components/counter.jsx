
import React, { useState } from "react";

function Counter() {
  const [a, b] = useState(50);
  return (
    <div>
      <h1 className="w-full h-20 font-style:italic; font-extrabold text-5xl">This is Counter</h1>
      <h2 className="text-5xl">{a}</h2>

      <button onClick={() => b(a + 1)} className="rounded-2xl bg-taupe-600 h-12 w-20">
        Counter
      </button>
    </div>
  );
}

export default Counter;
