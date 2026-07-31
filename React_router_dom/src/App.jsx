import React from 'react'
import Navbar from './navbar/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Contact from './Pages/Contact'
import {Routes, Route } from 'react-router-dom'
import Footer from './footer/Footer'
import Notfound from './Pages/Notfound'
import Product from './Pages/Product'
import Men from './Pages/Men'
import Women from './Pages/Women'
import Kids from './Pages/Kids'

const App = () => {
  
  return (
<div className='web'> 

    <Navbar/> 
    <div className='main'> 
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/Products'element={<Product/>}>
         <Route path='men' element={<Men/>}></Route>
         <Route path='women' element={<Women/>}></Route>
         <Route path='kids' element={<Kids/>}></Route>
      </Route>
      <Route path='*' element={<Notfound/>}></Route>
    </Routes>
    </div>
    <Footer/>
    </div>  
  )
}

export default App