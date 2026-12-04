import React from "react";

function counter() {
     const [a, b] = useState(50);
  return (
    <div>
      <h1 className="w-full h-20 font-style:italic;">This is aashish</h1>
      <h2>{a}</h2>

      <button onClick={() => b(a + 1)} className="rounded-2xl bg-taupe-600 h-12 w-20">
        Counter
      </button>
    </div>
  );
}

export default counter;
