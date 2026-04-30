import React, { useState } from 'react'


// onchange event 
const Exercise4 = () => {
    const[data,setData]=useState("")

  return (
    <div>
      <form >
        <input type="text" 
        id="name"
        value={data} 
        onChange={(e)=>setData(e.target.value)} />

        <h2> text:{data}</h2>
      </form>
    </div>
  )
}

export default Exercise4
