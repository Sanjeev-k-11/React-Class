import React from 'react'

class Counts extends React.Component{

  constructor(){
    super();
    this.state={
      color:"red"
    }
  }

  colorch=()=>{
    this.setState(pre=>{
      let a;
      switch(pre.color){
        case "red":
          a="blue";
          break;
        case "blue":
          a="green";
          break;
        case "green":
          a="red";
          break;
      }
      return{color: a}
    })
  }

render(){
  return(
    <div style={{backgroundColor:this.state.color}}>
      <label>color change</label>
      <p>this is a {this.state.color}</p>
      <button onClick={this.colorch}>click</button>
    </div>
  )
}

}


export default Counts