

import React, { useEffect, useRef } from 'react'

 const UseRefexample1 = () => {

    const Myref = useRef('');

    useEffect(()=>{
        Myref.current.focus();

    },[])


  return (
    <div>
        
        <input type='text' ref={Myref} className='outline-0 border-2 border-solid border-amber-500' />
    </div>
  )
}


export default UseRefexample1;