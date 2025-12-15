import React from 'react'
import { useLocation } from 'react-router-dom'

export const About = () => {
  const loc = useLocation()
  const {compName,locationComp,work}=loc.state || {}

  return (
    <div>
      <p>this is the about section</p>
      <p>company name is {compName}</p>
      <p>location is {locationComp}</p>
      <p>work is {work}</p>
    </div>
  )
}
