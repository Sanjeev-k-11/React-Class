// create me button with toggle on/off and also update the state in the heading style the div section with css modle

import React, { useState } from 'react'

const Toglebutton = () => {
    const [butt, setButt] = useState(false)

    const togglebutton = () => {
        setButt(!butt)
    }


    return (
        <div>
            <h1>Button : {butt ? "off" : "on"}</h1>
            <button onClick={togglebutton}>{butt ? "on" : "off"}</button>
        </div>
    )
}



export default Toglebutton;