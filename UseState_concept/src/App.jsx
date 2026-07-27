import React, { useState } from 'react'

const App = () => {
  const [count, setcount] = useState(0)
 function decrease() {
    
    setcount(count-1);
  }
  function increase() {
    
    setcount(count+1);
  }
  return (
    <div className='parent'>
      <h1>Count = {count}</h1>
      <div className='buttondiv'>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
      </div>
    </div>
  )
}

export default App