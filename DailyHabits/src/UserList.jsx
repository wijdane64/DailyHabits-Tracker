import { useState } from "react";

function Userlist({ value, onChange }) {

  const [users] = useState(["wijdane", "Bob", "sofia"]);

  return (
    <select
      value={value}                
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "6px",
      }}
    >
      {users.map((user, index) => (
        <option key={index} value={user}>
          {user}
        </option>
      ))}
    </select>
  );
}

export default Userlist;