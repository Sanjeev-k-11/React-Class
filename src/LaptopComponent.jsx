// using class extends component change color after the color is applyed

import React from 'react'

class LaptopComponent extends React.Component{
    constructor(){
        super();
        this.state={
            brand:"samsung",
            color:"red",
            bg:"yellow",
            processor:"android16"
        }
    }
    colorchange=()=>{
        this.setState({
            color:"blue"
        })
    }
    render() {
        return (
            <div style={{backgroundColor:this.state.color, padding:"2px"}}> 
                <p>this is the mobile  {this.state.brand} brand and {this.state.color} color and {this.state.processor} processor and {this.state.bg} background</p>
                <button onClick={this.colorchange}>change color</button>
            </div>
        )
    }
}

export default LaptopComponent;