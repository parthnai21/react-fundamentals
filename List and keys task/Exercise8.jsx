import React from 'react'

const Exercise8 = () => {
    const users=[
        { id:1, name:'rahul' },
        {id:2, name:'john'},
        {id:3, name:'priya'},
        {id:4, name:'manoj'}
    ]
  return (
    <div>
       <div>
      <h1>User List</h1>
      <ul>
        {users.map((i) => (
          <li style={{listStyle:"none"}} key={i.id}>
             id:{i.id},{i.name} 
          </li>
        ))}
      </ul>
    </div>
      
    </div>
  )
}

export default Exercise8
