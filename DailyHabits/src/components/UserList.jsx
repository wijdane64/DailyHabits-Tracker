
function Userlist({ users,selectedUser, onChange }) {

  return (
    <select
      name="user" 
        value={selectedUser}                
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "10px",
        border: "1px solid #ddd",
        borderRadius: "6px",
      }}
    >
      {users.map((user, index) => (
        <option key={index} value={user.name}>
          {user.name}
        </option>
      ))}
    </select>
  );
}

export default Userlist;