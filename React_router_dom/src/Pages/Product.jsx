import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
    
        <div className='nav1'>
            <Link className='items' to="men">Men</Link>
            <Link className='items ' to="women">Women</Link>
        </div>
     
        
           <Outlet/></div>

  )
}

export default Product