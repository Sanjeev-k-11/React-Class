// show and hide input through one button

import React, { useState } from 'react'

 const Passwordshow = () => {
    const [showPassword, setShowPassword] = useState(false)
    const [Password, setPassword] = useState('')

    const toglebutton = ()=>{
        setShowPassword(!showPassword);
    }
  return (
    <div>
        <label>password</label>
        <input type={showPassword ? "text":"password"} value={Password} onChange={(e)=>setPassword(e.target.value)} name='password' placeholder='Password'/>
        <button onClick={toglebutton}>{showPassword?"hide":"show"}</button>

        {showPassword &&(
          <div>
            <h1>value : {Password}</h1>
          </div>
        )}

    </div>
  )
}

export default Passwordshow