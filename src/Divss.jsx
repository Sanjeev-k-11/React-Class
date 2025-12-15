// import React from 'react'

// import di from './div.module.css';
// const Divss = () => {
//   return (
//     <div className={di.my}>
//       <h1 >My Favorite Foods   </h1>
//       <div  >
//         <a className={di.cls}>Pizza <a>Italian</a></a>
//         <a className={di.cls1}>Noodles</a>
//         <a className={di.cls2}>PavBhaji</a>
//       </div>

//     </div>
//   )
// }

// export default Divss
import React from 'react';
import Card from './card';

const Divss = () => {
  return (
    <div>
      <Card type="Pizza" origin="Italian" />
      <Card type="Noodles" origin="Chinese" />
      <Card type="Pav Bhaji" origin="Indian" />
    </div>
  );
};

export default Divss;
