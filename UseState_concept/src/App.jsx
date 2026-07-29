import React, { useState } from 'react'

const App = () => {
//-------------------------------LOCAL STORAGE------------------------------------------
localStorage.clear();
const  arr=[1,2,3]
const age=12
localStorage.setItem('user',JSON.stringify(arr));
localStorage.setItem('age',JSON.stringify(age))
localStorage.removeItem('age')
const data=JSON.parse(localStorage.getItem('user'))
const res=Object.entries(data);
console.log(res[0][0])



  //----------------------------useSate Concept---------------------------------------------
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