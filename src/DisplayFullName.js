import React, { useState } from "react";

const DisplayFullName = () =>{
    const [firstname, setFirstName]=useState("");
    const [lastname,setLastName]=useState("");
    const [fullname, setFullName] = useState("");

    const getFirstName =(e)=>{
        console.log(setFirstName(e.target.value));
        
    }
    const getLastName =(e)=>{
        setLastName(e.target.value);
    }
    const getFullName = (e) =>{
        e.preventDefault()
        setFullName(`${firstname} ${lastname}`);
    }

    return(
            <div style={{ fontFamily: '"Times New Roman", Times, serif', padding: "20px" }}>
            <h1>Full Name Display</h1>
            <form onSubmit={getFullName}>
            First Name : <input type="text" value={firstname} onChange={getFirstName}  required></input><br/>
            Last Name : <input type="text" value={lastname} onChange={getLastName}  required ></input><br/>
            <button type="submit">Submit</button>
            </form>
            {fullname && (
            <h2 style={{ marginTop: "20px" }}>Full Name: {fullname}</h2>
            )}
        </div>
    )
}

export default DisplayFullName;