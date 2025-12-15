import React, { useState } from 'react';

export const FormValidation = () => {
  const [mydata, setmydata] = useState({
    fname: "",
    lname: "",
  });

  const [error, setError] = useState({
    fnameerror: "",
    lnameerror: "",
  });

  const change = (e) => {
    const { name, value } = e.target;
    setmydata((prev) => ({ ...prev, [name]: value }));
     if (value.trim() === "") {
      setError((prev) => ({
        ...prev,
        [`${name}error`]: `${name === "fname" ? "First" : "Last"} name is required`
      }));
    } else {
      setError((prev) => ({
        ...prev,
        [`${name}error`]: ""
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let fnameerror = "";
    let lnameerror = "";

    if (!mydata.fname.trim()) {
      fnameerror = "First name is required";
    }

    if (!mydata.lname.trim()) {
      lnameerror = "Last name is required";
    }

    setError({ fnameerror, lnameerror });

    // If no errors, show the alert
    if (!fnameerror && !lnameerror) {
      alert(`First Name: ${mydata.fname}\nLast Name: ${mydata.lname}`);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Form Validation Example</h2>
      <form onSubmit={handleSubmit}>
        <label>First Name: </label>
        <input
          type="text"
          name="fname"
          value={mydata.fname}
          onChange={change}
        />
        <br />
        {error.fnameerror && <p style={{ color: "red" }}>{error.fnameerror}</p>}

        <label>Last Name: </label>
        <input
          type="text"
          name="lname"
          value={mydata.lname}
          onChange={change}
        />
        <br />
        {error.lnameerror && <p style={{ color: "red" }}>{error.lnameerror}</p>}

        <button type="submit" style={{ marginTop: '10px' }}>
          Submit
        </button>
      </form>
    </div>
  );
};
