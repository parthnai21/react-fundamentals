import React from 'react'
import { useState } from 'react'

const Exercise6 = () => {
    const [age,SetAge]=useState(18)
    const handleinput=(e)=>{
        SetAge((e.target.value))
    }
  return (
    <div>
      <input type="number"
       value={age}
       placeholder='Enter  your age'
       onChange={handleinput} />

       {
        age>=18 ?(
            <p>'you are eligible to vote'</p>
        ) :(
           <p>you are not eligible to vote</p>
        )
       }
    </div>
   
  )
}

export default Exercise6
