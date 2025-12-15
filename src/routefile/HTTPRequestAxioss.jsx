import axios from "axios";
import React, { useState } from "react";

export const HTTPRequestAxioss = () => {
  const [users, setUsers] = useState([]);

   const fetchData = () => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setUsers(res.data))
      .catch((err) => console.log(err));
  };

   const deleteUser = (id) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then(() => {
         setUsers(users.filter((user) => user.id !== id));
      })
      .catch((err) => console.log(err));
  };
  return (
    <div>
      <button style={{}} onClick={fetchData}>Load Users</button>

      <table >
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td><button style={{backgroundColor:"red", color:"pink"}} onClick={() => deleteUser(user.id)}>Delete</button></td>

            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
