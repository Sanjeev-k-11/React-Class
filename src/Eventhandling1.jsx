import React from "react";
class EventHandling1 extends React.Component{
    newfun=()=>{
        alert('this is the class component')
    }
    render(){
        return(
            <div>
                <h1>Event class Handling class component</h1>
                <button onClick={this.newfun} >Click class</button>
            </div>
        )
    }
}

export default  EventHandling1;

