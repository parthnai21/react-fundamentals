import React, { useState } from 'react'

const Exercise5 = () => {
    const [isloggedin,setLoggedin]=useState(false)

    const handleLogout= ()=>{
      setLoggedin(false)
      alert('logout sucessfully')
    }
    const handlelogin =()=>{
       setLoggedin(true)
        alert('login sucessfully')
    }
  return (
    <div style={{textAlign:"center",marginTop:'20px '}}>
        {isloggedin ?(
      <button onClick={handleLogout} >logout</button>):(

      <button onClick={handlelogin}>login</button>)}
    </div>
        
  )
}

export default Exercise5
