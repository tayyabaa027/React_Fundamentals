import React from 'react'
import { Link, Links } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="parent">
        <div><h3>TRAVORA</h3></div>
        <div className='nav'>
            <Link className='items' to='/'>Home</Link>
            <Link  className='items' to='/about'>About</Link>
            <Link  className='items' to='/contact'>Contact</Link>
            <Link className='items' to='/Products'>Products</Link>
            
        </div>
    </div>
  )
}

export default Navbar