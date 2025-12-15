import React, { useState } from 'react'
import TheamGetter from './TheamGetter'

export const themcontext = React.createContext()
const TheamProvider = () => {
    const [theam, setTheam] = useState('light')

    return (
        <div>

            <themcontext.Provider value={{theam,setTheam}}>
                <TheamGetter/>
            </themcontext.Provider>
        </div>
    )
}

export default TheamProvider