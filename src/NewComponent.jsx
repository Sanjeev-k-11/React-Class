import React from 'react'

class NewComponent extends React.Component{
    render(){
        // return React.createElement('h1',{style:{color:'red'}}, 'this is creatElement')
        return React.createElement('div',{style:{background:'yellow'}},React.createElement('h1',{style:{color:'purple'}},'this is the createElement inside the div'))
    }
}

export default NewComponent;