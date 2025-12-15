import React, { useState } from "react"

const UseTogle=()=>{
    const [toggle,setToggle]=useState('off')
    const changetogle=()=>{
        setToggle((toggle)=>toggle=='off'?'on':'off')
    }
    return [toggle,changetogle]
}

export default UseTogle;
