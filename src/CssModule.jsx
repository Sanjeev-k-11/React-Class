import React from 'react'
import sty from './CSSModule.module.css'
import sty2 from './CSSModule1.module.css'
console.log(sty)
console.log(sty2)
const CssModule = () => {
  return (
    <div className={sty.mystyle}>
      <h1>this is css Module Example</h1>
    </div>
  )
}

export default CssModule



//component lavel