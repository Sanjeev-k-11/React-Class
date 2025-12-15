import React from 'react'

class Home1 extends React.Component{
    render(){
        // return React.createElement('h1',{style:{backgroundColor:'yellow',color:'black',padding:'24px',margin:'24px'}},'hello home 1'),
        return React.createElement('div',{style:{background:'green'}},
            React.createElement('h1',{style:{color:'black',margin:'24px',padding:'24px'}},
                'hello this is the div form'
            ))
            
            
    }
    
    
}



export default Home1