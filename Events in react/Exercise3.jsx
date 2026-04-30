import React, { useState } from 'react'


  // onclick Event
const Exercise3 = () => {
    const[text,setText]=useState("Not clicked")
    function handlevent() {
        setText('Clicked')
    }
  return (
    <div>
        <h1>{text}</h1>
     <button onClick={handlevent}>Click</button>  
    </div>
  )
}

export default Exercise3
