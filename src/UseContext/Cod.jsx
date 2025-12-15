import React, { useState } from 'react'

export const Cod = () => {
const [show,setshow]=useState(false)
  const [data, setData] = useState({
    role: "",
    fname: "",
    lname: ""
  })

   

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData({...data, [name]: value})
  }
   const ch=()=>{
    setshow(!show)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log(data)
    alert(`${data.fname}, ${data.lname} ${data.role}`)
  }

  return (
    <div style={{padding:"20px", backgroundColor:"red", borderRadius:"10%", color:"white"}}>
      <h2>Form With Select + 4 Inputs</h2>

      <form onSubmit={handleSubmit}>

        <label>Select Role:</label><br/>
        <select style={{backgroundColor:'black'}} name="role" value={data.role} onChange={handleChange}>
          <option  value="">--Select--</option>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option> 
        </select>
        <br/><br/>

        <label>First Name:</label>
        <input style={{backgroundColor:'white', borderRadius:"8%", marginLeft:"5px", color:"black"}}
          type="text" 
          name="fname"
          value={data.fname}
          onChange={handleChange}
          placeholder="Enter First Name"
        />
        <br/><br/>

        <label>Last Name:</label>
        <input  style={{backgroundColor:'white', borderRadius:"8%", marginLeft:"5px",color:"black"}} 
          type="text" 
          name="lname"
          value={data.lname}
          onChange={handleChange}
          placeholder="Enter Last Name"
        />
        <br/><br/>

         
        <button type="submit">Submit</button>
        <button onClick={ch}>{show?"hide":"show"}</button>
        

        
      </form>
     {show &&( <div><h1>here input showing</h1>
        <h1>{data.fname}, {data.lname} {data.role}</h1></div>)}
    </div>
  )
}
