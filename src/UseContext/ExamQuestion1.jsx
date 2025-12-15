import React, { useState,useEffect } from 'react'

 const ExamQuestion1 = () => {

    const [like,setlike]=useState(0)
    const [show,setShow]=useState(true)

    const increse=()=>{
        setlike((pre)=>pre+1)
    }

    const dis = ()=>{
        setlike((dis)=>dis-1)
    }
    useEffect(() => {
        if(like !=0){
            console.log("updated")
        }
    }, [like]);
  return (
    <div>
        <button onClick={()=>setShow(!show)}>{show?"unmout":"mout"}</button>

        {show && (
            <div>
                <h1>count : {like}</h1>
                <button onClick={increse}>click for increse</button>
                <button onClick={dis}>click for increse</button>

            </div>
        )}
    </div>

  )
}


export default ExamQuestion1;