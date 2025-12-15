import './JSXBasics.css'
function calculateWeight(wt) {
    return wt * 100;
}

const style1={
color:"red",

background:"yellow",
padding:'25px',
marging:'25px',
 

}
const dat =()=> alert("picup the ")
// function button() {
//     alert('hello');
// }
function JSXBasics() {
    const x = 5 + 5;
    return (
        <div className="myclass">

            <h1>I have calculated {10 * 5} </h1>
            <h1>sum is : {x} </h1>
            <h4>the calculation of weight is:{calculateWeight(5)}</h4>
            <button onClick={dat} >click
            </button>

            <div style={style1}>
                <h2>Hello, this is the second div</h2>

            </div>
        </div>

    )
}

export default JSXBasics;