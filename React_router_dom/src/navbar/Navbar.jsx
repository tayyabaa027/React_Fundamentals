import React from 'react'
import { Link, Links, useNavigate } from 'react-router-dom'

const Navbar = () => {
  const navigate=useNavigate();
  return (
    <>
    <div className="parent">
        <div><h3>TRAVORA</h3></div>
        <div className='nav'>
            <Link className='items' to='/'>Home</Link>
            <Link  className='items' to='/about'>About</Link>
            <Link  className='items' to='/contact'>Contact</Link>
            <Link className='items' to='/Products'>Products</Link>
            
        </div>
    </div>
    <div style={{display:'flex' , gap:5  ,height:"30px", backgroundColor:'black' , paddingTop:"10px",  paddingLeft:"10px"  }}>
      <button onClick={()=>{navigate('/')}}>Return to home</button>
      <button onClick={()=>{navigate(-1)}}> Back</button>
      <button onClick={()=>{navigate(+1)}}> Next</button>
    </div>
    </>
  )
}

export default Navbar