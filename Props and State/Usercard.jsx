import React from 'react'

const Usercard = ({name,age,location}) => {

  return (
    <div >
      <div style={{
        border: '2px solid black',
        borderRadius:"10px",
        padding:'15px',
        width:'200px'
      }}>
      <h2>{name}</h2>
      <p>Age:{age}</p>
      <p>Location:{location}</p>
      </div>
    </div>
    
  )
}
function Details (){
return(
     <div>
        <Usercard name="demo" age={25} location={'delhi'}/>
    </div>
)
}

export default Details
