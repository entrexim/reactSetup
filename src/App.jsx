import React, { useState } from "react";

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Products from "./components/products.jsx";
import Login from "./components/login.jsx"
import Signup from "./components/signup.jsx"
import Home from "./components/home.jsx"
import Courses from "./components/courses.jsx"
import About_us from "./components/about_us.jsx"
import Experience from "./components/experience.jsx"
import Bakloli from "./components/bakloli.jsx"
import Counter from "./components/counter.jsx"
import Dashboard from "./components/Dashboard.jsx"
import UseEffect_practice from "./components/useEffect_practice.jsx"
import Propdrilling from "./components/propDriling.jsx"
import ContextAPI from "./components/contextAPI.jsx"


function App() {
  const name ='rammo'
  const designation = 'madem'

  return (
    <Routes>

      <Route path="/" element={<Home/>}></Route>
      <Route path="/login" element={<Login username={name} designation={designation}/>}></Route>
      <Route path="/signup" element={<Signup />}></Route>
      <Route path="/Dashboard" element={<Dashboard/>}></Route>
      <Route path="/courses" element={<Courses/>}></Route>
      <Route path="/about_us" element={<About_us />}></Route>
      <Route path="/experince" element={<Experience />}></Route>
      <Route path="/bakloli" element={<Bakloli />}></Route>
      <Route path="/products" element={<Products />}></Route>
      <Route path="/counter" element={<Counter />}></Route>
      <Route path="/useeffect_practice" element={<UseEffect_practice />}></Route>
      <Route path="/propdrilling" element={<Propdrilling/>}></Route>
      <Route path="/contextapi" element={<ContextAPI />}></Route>
      

    </Routes>
       

     

    

    
    

  

  );
}

export default App;
