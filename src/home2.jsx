import React from 'react'
const name='sanjeev kumar';
const  name1={
    name:'sanjeev',
    age:24,
    degree:'B.Tech'
}

const dta=()=>alert("hello alert");
const user=['sanjeev','rajvardan','sudhir'];

const click=()=>alert('hi this is the popup alert');
function Welcome(props){
    return <h1>this is the propsss statement{props.name}</h1>
}

class Welcome2  extends React.Component{
render(){
    return <h1>hello , {this.props.name}</h1>
}
}
const Home2 = () => {
  return (
    <div>
      <h1>hi my name is,{name}</h1>
      <h4>hi my name is {name1.name}</h4>
      <h4>hi my age {name1.age}</h4>
      <h4>hi my degree is {name1.degree}</h4>
      <button onClick={click}>click alert</button>
      <ul>{user.map(name=>(<li key={name}>{name}</li>))}</ul>
       <Welcome name="react devloper" />
            <Welcome2 name="react devloper" />
<button onClick={dta}>click data</button>
    </div>
  )
}

export default Home2
