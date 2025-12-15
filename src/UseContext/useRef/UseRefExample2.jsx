import React, { useEffect, useRef, useState } from 'react'

export const UseRefExample2 = () => {
  const [val,setval]=useState('')
  const preRef=useRef('')
  const renderval=useRef(0)
  useEffect(()=>{
    preRef.current=val;
    renderval.current=renderval.current+1;
  },[val])
  return (
    <div>
      <h1>value {val}</h1>
      <input type='text' ref={preRef} value={val} onChange={(e)=>setval(e.target.value)}/>
      <h2>current : {preRef.current} </h2>
      <h2>pre {renderval.current}</h2>
    </div>
  )
}
