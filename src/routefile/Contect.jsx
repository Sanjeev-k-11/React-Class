import axios from 'axios';
import React, { useEffect, useState } from 'react'

export const Contect = () => {
  const qparm=new URLSearchParams(window.location.search);
  const id=qparm.get('id')
  const [users,setusers]=useState([]);

  useEffect(()=>{
    axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then(res=>setusers(res.data))
    .catch(err=>console.log(err))
  }, []);
  return (
    <div>
      <p>this is the contect page</p>
      <p>Name : {users.name}</p>
      <p>usename : {users.username}</p>
      <p>Email: {users.email}</p>
      <p>phone number: {users.phone}</p>
    </div>
  )
}
