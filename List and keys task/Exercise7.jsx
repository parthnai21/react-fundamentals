import React, { useState } from 'react'

const Exercise7 = () => {
    const [fruits,SetFruits]=useState(['Apple,banana,mango,kiwi,watermelon'])
  return (
    <div>
       {
            fruits.map((i,index)=>{
              return(
               <li key={index}>{i}</li>
              )
            })
        }
    </div>
  )
}

export default Exercise7
