// React to share data between components without passing props


import React, { useContext } from 'react'
import { marksContext, snameContext } from './ProviderComp';

 const ComponentY = () => {
    const sname = useContext(snameContext)
    const marks = useContext(marksContext)
  return (
    <div>
        <h2>welcome to the component</h2>
        <h1> my name is {sname} and my marks is {marks}</h1>
        
    </div>
  )
}

export default ComponentY;