import React, { useState } from 'react'

export const ControlledComponent = () => {

    const [mydata, setmydata] = useState({
        fname: "",
        lname: "",
        review: ""
    })

    const change = (e) => {
        const { name, value } = e.target;
        setmydata((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        

        if (!mydata.fname || !mydata.lname) {
            alert("Please fill out both first and last name");
            return;
        }

        alert(`First Name: ${mydata.fname}
Last Name: ${mydata.lname}
Review: ${mydata.review}`);
    }

    const resetForm = () => {
        setmydata({
            fname: "",
            lname: "",
            review: ""
        });
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>Multiple Inputs</h1>

            <form onSubmit={handleSubmit}>

                <label>First Name: </label>
                <input
                    type="text"
                    name="fname"
                    value={mydata.fname}
                    onChange={change}
                /><br /><br />

                <label>Last Name: </label>
                <input
                    type="text"
                    name="lname"
                    value={mydata.lname}
                    onChange={change}
                /><br /><br />

                <label>Review: </label>
                <textarea
                    name="review"
                    value={mydata.review}
                    onChange={change}
                ></textarea><br /><br />

                <button type="submit">Submit</button>
                <button type="button" onClick={resetForm} style={{ marginLeft: '10px' }}>
                    Reset
                </button>
            </form>

            <br />
            <h3>Live Preview:</h3>
            <p><strong>First Name:</strong> {mydata.fname}</p>
            <p><strong>Last Name:</strong> {mydata.lname}</p>
            <p><strong>Review:</strong> {mydata.review}</p>
        </div>
    )
}
