import React, { useState } from 'react'

const Counter = () => {
    const [number,setNumber]=useState(0)
    
  return (
    <div>
      <p>Count:{number}</p>
      <button onClick={()=> setNumber(number+1)} > Increase </button><br /><br />
       <button onClick={()=> setNumber(number-1)} > decrease </button>
    </div>
  )
}

export default Counter
