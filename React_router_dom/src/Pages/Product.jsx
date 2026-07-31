import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
    
        <div className='nav1'>
            <Link className='items' to="men">Men</Link>
            <Link className='items ' to="/Products/women">Women</Link>
            <Link className='items ' to="kids">Kids</Link>
        </div>
     
        
           <Outlet/></div> //outlet for to render childs 

  ) //write to="men" or "/Products/men"
}

export default Product