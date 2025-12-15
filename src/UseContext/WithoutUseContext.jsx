//UseContext

// React to share data between components without passing props

//prop driling



import React, { useState } from 'react'

const WithoutUseContext = () => {
    const [subject, setSubject] = useState('React')

    return (
        <div >
            <h1>this is the first component and passing the subject as prop componentA </h1>

            <ComponentA subject={subject} />
        </div>
    )
}

const ComponentA = ({ subject }) => {
    return (
        <div>

            <h1>this is the first componenta and reciving the props from component</h1>
            <ComponentB subject={subject} />

        </div>
    )
}

const ComponentB = ({subject}) => {
    return (
        <div>
            <h2>this is component b and reciving the props from componentA</h2>
            <h2>I am studing the subject: {subject}</h2>
        </div>
    )
}
export default WithoutUseContext