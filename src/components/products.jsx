import React, { useState } from 'react'

function products({ }) {
  const [b, c] = useState(false)
  return (
    <div>



      <div className="bg-indigo-900 w-full h-40">
        <h1 className={`text-9xl font-extrabold text-white ${b === false ? "bg-amber-300" : "bg-pink-500"}`}>
          hello

        </h1>
        <h2>{}</h2>
      </div>
      <button onClick={() => c(!b)} className='rounded-2xl w-50 h-10 bg-red-600 mt-2.5'>I m button </button>

    </div>

  );
}

export default products
