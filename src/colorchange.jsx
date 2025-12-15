import React from 'react'


class Colorchange extends React.Component {

    constructor(){
        super();
        this.state={
            color:"red"
        }
    }
    colorcange=()=>{
        this.setState(prev=>{
            let colo;
            switch(prev.color){
                case "red":
                colo="blue"
                break;
                case "blue":
                colo="green";
                break;
                case "green":
                    colo="red";
                    break
            }
                return{
                    color:colo  }
        })
    }


    render() {
        return (
            <div style={{backgroundColor:this.state.color,padding:"2px" ,width:"500px",height:"500px"}}>
                <p >this is the color {this.state.color}</p>
                <button onClick={this.colorcange}>change</button>
            </div>
        )
    }
}
export default Colorchange; 