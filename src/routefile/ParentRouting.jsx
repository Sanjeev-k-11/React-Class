import React from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import { Home } from './Home'
import { Contect } from './Contect'
import { About } from './About'
import { Datafile } from './Datafile'

export const ParentRouting = () => {
    const aboutData={
        compName:"samsung",
        locationComp:"punjab",
        work:"form home"
    }
    const navigatepage=()=>{
        const navigate=useNavigate();
        return(
            <div>
                <button onClick={()=>navigate(-1)}>Previous</button>
                <button onClick={()=>navigate(+1)}>Next</button>
            </div>
        )
    }
  return (
    <div>
      <div><Link to='/home'>Home</Link></div>

      {/* send query */}
      <div><Link to='/datafile?name=Harsh&regnno=123456'>Datafile</Link></div>

      <div><Link to='/contact?id=4'>content</Link></div>
      <div><Link to='/about' state={aboutData}>about</Link></div>

      <Routes>
        <Route path='/home' element={<Home />} />
 
        <Route path='/datafile' element={<Datafile />} />

        <Route path='/contact' element={<Contect />} />
        <Route path='/about' element={<About />} />
      </Routes>
    </div>
  )
}
