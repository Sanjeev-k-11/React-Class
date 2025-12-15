import React from 'react'

function EventHandling(){

      function alts(){
    alert ("this is an alert")
}
  return (
    <div>
      <h1>Event Handling Function Component</h1>
      <button onClick={alts}>Click Here</button>
    </div>
  )
}

export default EventHandling 

//
