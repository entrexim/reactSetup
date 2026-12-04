import React from 'react'
import Navbar from './navbar.jsx'

function home() {
  return (
    <div>
      <Navbar/>
      <div className='h-40 bg-amber-300'>
        <h1 className='text-9xl '>home</h1>
        <Link to="/products/car">Cars</Link> |{" "}
        <Link to="/products/bike">Bikes</Link>

      </div>



      
    </div>
  )
}

export default home
