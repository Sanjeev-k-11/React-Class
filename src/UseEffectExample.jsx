//comonent life cycle is
// 1 . initalization   ,    2.mounting  ,  3.updating , 4.then unmounted 

//useEffect lets you run code after the component renders
// Fetching data ,Running timers, Listening to events , Updating the document title


//ues  for useEffect 
import React, { useState, useEffect } from 'react'

 const UseEffectExample = () => {
    const [like,setLike] = useState(0);
    const [value, setValue]=useState('React')
    const changeLike=()=>{
        setLike((pre)=>pre+1);
    }

    const changeValue=()=>{
        setValue(()=>{return "java"})
    }


    useEffect(() => {
        console.log("The component is mounted",like);
        return ()=>console.log("the component is unmounted",like)
    },[like]);  //in console it not showing multiple time mounting only showing in single time if i remove [] then 
            // it showing again mounting miltiple time 

  return (
    <div>

        <h1>Like: {like}, value is {value}</h1>
        <button onClick={changeLike}>Like</button>
        <button onClick={changeValue}>Like</button>
        
        

    </div>
  )
}
export default UseEffectExample;