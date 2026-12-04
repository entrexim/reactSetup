import React, { useState } from 'react'

function products({naam,data}) {
  const [b,c]= useState(false)
  return (
    <div>
      <div className="w-full bg-amber-950 h-2">
      <h1>here we will show Products</h1>
      <div>{naam}</div>
      <h1>{data.age}</h1>
      <h1>{data.bheem}</h1>

      <div className="bg-indigo-900 w-full h-40">
        <h1 className={`text-9xl font-extrabold text-white ${b=== false ? "bg-amber-300": "bg-pink-500"}`}>
          hello
         
        </h1>
        <button onClick={()=>c(!b)} className='rounded-2xl w-50 h-10 bg-red-600 mt-2.5'>I m button </button>
      </div>

      </div>
    </div>
  );
}

export default products
