import axios from "axios";
import React, { useState } from "react";

export const HTTPRequestAxios = () => {
  const [users, setUsers] = useState([]);
  const [userId, setUserId] = useState("");
  const [resmessage, setResMessage] = useState("");
  const [errormessage, setErrorMessage] = useState("");

  const newdata = {
    name: "aman",
    username: "Aman64",
    email: "a@gamil.com",
  };

  // PUT Request - Update User
  const fetchData = () => {
    axios
      .put("https://jsonplaceholder.typicode.com/users/1", newdata)
      .then((res) => {
        setUsers([res.data]);     
        setResMessage("User updated successfully!");
        setErrorMessage("");
      })
      .catch((err) => {
        console.log(err);
        setErrorMessage("Failed to update user!");
        setResMessage("");
      });
  };

  // GET single user
  const fetchsingleData = (e) => {
    e.preventDefault();

    axios
      .get(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then((res) => {
        setUsers([res.data]);
        setResMessage("User fetched successfully!");
        setErrorMessage("");
      })
      .catch((err) => {
        console.log(err);
        setErrorMessage("User not found!");
        setResMessage("");
      });
  };

  return (
    <div>
      <button onClick={fetchData}>Update User</button>

      <form onSubmit={fetchsingleData}>
        <input
          type="number"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          placeholder="Enter ID"
        />
        <button type="submit">Fetch User</button>
      </form>

      {/* Show Messages */}
      {resmessage && <p style={{ color: "green" }}>{resmessage}</p>}
      {errormessage && <p style={{ color: "red" }}>{errormessage}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            <strong>ID:</strong> {user.id} — 
            <strong>Name:</strong> {user.name} — 
            <strong>Email:</strong> {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};
