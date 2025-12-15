import React from 'react'
import './tailwindcss.css'
const Tailwindcss = () => {
  return (
    <div className='border-3 border-solid bg-white border-green-200 w-90  rounded-xl p-4'>
      {/* <h2 className='text-5xl p-8'>This is the tailwind css</h2> */}
      <img className='w-40 h-40  rounded-full mx-auto mb-4' src='https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/250px-Image_created_with_a_mobile_phone.png'></img>
      <p className='text-black p-6'>Tailwindcss made design so simple! could create responsive layoute  writing a simple css file</p>
        <h2 className='text-black text-xl '>-Ankit Sharma</h2>
        <h2 className='text-black text-l pb-2 '>Frontend devloper</h2>
         

    </div>
  )
}

export default Tailwindcss
