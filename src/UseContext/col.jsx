import React  from "react";

class Col extends React.Component{
    constructor(){
        super();
        this.state={
            name:"sanjeev"
        }
    }

    colochg=()=>{
        this.setState(pre=>{
            let a;
            switch(pre.name){
                case "sanjeev":
                    a ="red"
                    break;
                 case "red":
                    a ="sanjeev"
                    break;

            }return{
                name:a
            }
        })
    }
    render(){
        return(
            <div>
                <h1>show: {this.state.name}</h1>
                <button onClick={this.colochg}>cl</button>
            </div>
        )
    }
}

export default Col