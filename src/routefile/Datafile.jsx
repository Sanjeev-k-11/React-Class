import React from 'react'

export const Datafile = () => {
    const queryparm=new URLSearchParams(window.location.search);
    const name=queryparm.get('name');
    const reqno=queryparm.get('regnno');
  return (
    <div>
        <p>this is the data File</p>
        <p>name is {name}</p>
        <p>this is the reg no {reqno}</p>
    </div>
  )
}
