import React, { useState } from 'react'

const Crud = () => {
    const [name,setName]=useState('')
    const[email,setEmail]=useState('')
    const[password,setPassword]=useState('')
    const[data,setData]=useState([])

    const handlesubmit=(e)=>{
        e.preventDefault()
         
         setData(
            [...data, 
             {
                name:name,
                email:email,
                password:password
             }
            ]
         )
      
      setName('')
      setEmail('')
      setPassword('')
    }

    const deldata=(id)=>{
        let cleandata= data.filter((i,index)=>{
          return  index != id
        })

        setData(cleandata)
    }
  return (
    <div>
      <form onSubmit={handlesubmit} >
        <h2>Form</h2>
        <label htmlFor="name">name</label>
        <input type="text" 
            value={name} 
            required
            onChange={(e)=>setName(e.target.value)}
             id='name' />
             <br />
             <br />
             <label htmlFor="email">email</label>
             <input type="email" 
              required
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              id="email" 
              />
              <br />
              <br />
              <label htmlFor="password">password</label>
              <input type="password" 
               id="password" 
               required
               onChange={(e)=>setPassword(e.target.value)}
               value={password} />
                 <br />
                 <br />
               <button>Submit</button>
            </form>

            <table border={1}>
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>email</th>
                        <th>password</th>
                        <th>action</th>
                       
                    </tr>
                </thead>
                <tbody>
                    {
                        data.map((i,index)=>{
                            return(
                                <tr>
                                    <td key={index}></td>
                                    <td>{i.name}</td>
                                    <td>{i.email}</td>
                                    <td>{i.password}</td>
                                    <td><button onClick={()=>deldata(index)}>delete</button></td>

                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
    </div>
  )
}

export default Crud
