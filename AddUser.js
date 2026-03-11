import React, { useState, useEffect } from "react";

function AddUser({ users, setUsers, editUser, setEditUser }) {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {

    if (editUser) {

      setName(editUser.name);
      setEmail(editUser.email);
      setPhone(editUser.phone);

    }

  }, [editUser]);


const handleSubmit = async (e) => {
  e.preventDefault();

  const newUser = {
    id: Date.now(), // unique id
    name,
    email,
    phone
  };

  try {

    await fetch("https://jsonplaceholder.typicode.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(newUser)
    });

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    setName("");
    setEmail("");
    setPhone("");

  } catch {
    alert("Failed to add user");
  }
};

  return (

    <form onSubmit={handleSubmit}>

      <h2>{editUser ? "Edit User" : "Add New User"}</h2>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        required
      />

      <button type="submit">
        {editUser ? "Update User" : "Add User"}
      </button>

    </form>

  );
}

export default AddUser;