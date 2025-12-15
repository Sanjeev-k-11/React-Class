import React from 'react'
import './CssExternal.css'
//  import './CssExternal1.css' //when we using two time css module then it overlap the same name

const CssExternal=()=>{
  return (
    <div className='container'>
      <h1>this is the External css</h1>
    </div>
  )
}

export default CssExternal


// it is globel label