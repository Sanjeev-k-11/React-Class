import React from "react";

class DashboardComponent extends React.Component{
constructor(){
    super();
    this.state={color:'red', type:'d1', year:'2025'}
}
newfun=()=>{
    this.setState({year:'1995'})
}
    render(){

        return(
            <div>
            <h1>This is our new Dashboard</h1>
            <h1>this is the color {this.state.color}</h1>
        </div>
        )
    }
}
export default DashboardComponent;


