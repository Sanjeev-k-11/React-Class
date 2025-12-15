import React, { useRef } from 'react'

export const UnControlledComponent = () => {

    const Ref1=useRef(null)
    const Ref2=useRef(null)

    const handelsubmit =(e)=>{
        alert(`Welcome ${Ref1.current.value} ${Ref2.current.value}`)
        console.log(Ref1.current)
        console.log(Ref2.current)
        e.preventDefault()
    }
  return (
     <div style={{padding:"20px"}}>
        <h2>Uncontrolled Component Example</h2>
        <form onSubmit={handelsubmit}>
            <label>First Name: </label><br />
            <input type="text" ref={Ref1} placeholder='Enter First Name' /><br /><br />

            <label>Last Name: </label><br />
            <input type="text" ref={Ref2} placeholder='Enter Last Name' /><br /><br />

            <button type="submit">Submit</button>
        </form>
    </div>
  )
}
