import React, { useContext } from 'react'
import  { themcontext } from './TheamProvider'


 const TheamGetter = () => {

    const {theam,setTheam}= useContext(themcontext)

    const togle = ()=>{
        setTheam((Utheam)=>{
            return Utheam==="light"?"dark":"light"})
    }
  return (
    <div style={{backgroundColor: theam==="light" ?"white":"black", width:"full", padding :"50px", color:theam=== "light"?"black":"white"}}>
         <h1>Mode  : {theam}</h1>
        <button onClick={togle}>change color </button>
    </div>
  )
}


export default TheamGetter