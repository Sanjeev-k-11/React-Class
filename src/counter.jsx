import React from 'react'

class counter extends React.Component{
    constructor(){
        super();
        this.state={
            count:0
        }
    }
     plus=()=>{
     this.setState({
        count:this.state.count+1
     })
    }
    mins=()=>{
        this.setState({
            count:this.state.count-1
        })
    }
    reset=()=>{
        this.setState({
            count:0
        })
    }
    render(){
  return (
    <div>
      <h1>counter</h1>
      <h1>{this.state.count}</h1>
      <h1><button onClick={this.plus}>+</button></h1>
      <h1><button onClick={this.mins}>-</button></h1>
        <h1><button onClick={this.reset}>reset</button></h1>
    </div>
  )
}
  }

export default counter
