import React, { useState, useEffect } from 'react'

 const Unmount = () => {

    const [show,setshow]=useState(true)
    const [increse,setincrese]=useState(0);

    const tog=()=>{
        setincrese((pre)=>pre+1);
    }

    const dis=()=>{
        setincrese((dis)=>dis-1);
    }

    useEffect(() => {
        if(increse !=0){
            console.log("unmount");
        }
        
    }, [increse]);
  return (
    <div>
        <button onClick={()=>setshow(!show)}>{show?"unmout":"moute"}</button>

        {show &&(
            <div>
                <h1>value: {increse}</h1>
                <button onClick={tog}>inc</button>
                <button onClick={dis}>dis</button>
            </div>
        )}
    </div>
  )
}


export default Unmount