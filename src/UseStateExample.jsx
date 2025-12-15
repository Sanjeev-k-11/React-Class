// // usestate
// // store the data and update the state

// import React, { useState } from 'react'

//  const UseStateExample = () => {

//     const [count, setCount] = useState(0)

//     const inc = () => {
//         setCount(preVal=>preVal+1);

//     }

//     const dec = () => {
//         setCount(preVal => preVal - 1);

//     }

//     return (
//         <div>
//             <h1>count : {count}</h1>
//             <button onClick={inc}>Increment</button>
//             <button onClick={dec}>Decrement</button>

//         </div>


//     )
// }
// export default UseStateExample


// import React, { useState } from 'react'

// const UseStateExample = () => {
//     const [Led, setLed] = useState({
//         color: "black",
//         brand: "Samsung",
//         price: 45000,

//     })


//     const Colorchas = () => {
//         setLed((prevs) => {
//             let c;
//             switch (prevs.color) {
//                 case "black":
//                     c = "blue";
//                     break;
//                 case "blue":
//                     c = "green"
//                     break;
//                 case 'green':
//                     c = "black";
//                     break;
//             }
//             return { color: c };

//         })
//     }
//     return (
//         <div style={{ backgroundColor: Led.color ,padding:'24px'}}>

//             <h2>my led is of brand {Led.brand} and color is {Led.color} and price is {Led.price} </h2>
//             <button onClick={Colorchas}>click</button>



//         </div>
//     )
// }



import React, { useState } from 'react'

 const UseStateExample = () => {
    const [subject,setSubject] = useState(["react","java","PHP"]);

    const changesub=()=>{
        setSubject((prestate)=>{
            return([...prestate,"c++","java"])
        })
    }
  return (
    <div>
        <h2>the subject are {subject.join(" , ")}</h2>
    <button onClick={changesub}>click</button>
    </div>
  )
}


export default UseStateExample;