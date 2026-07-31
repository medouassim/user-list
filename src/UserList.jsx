import { useState, useEffect } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
  axios
    .get("https://dummyjson.com/users")
    .then((response) => {
      setListOfUser(response.data.users); // dummyjson wraps array in "users"
    })
    .catch((error) => {
      console.log(error);
    });
}, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>User List</h1>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
        {listOfUser.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "16px",
              width: "220px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{user.name}</h3>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>City: {user.address.city}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;