import { useState } from "react";
import Userlist from "./UserList"; 

function AddRoutine({ users ,setUsers}) {
  const [routine, setRoutine] = useState("");
  const [selectedUser, setSelectedUser] = useState("") 

  const handleSubmit = (e) => {
     e.preventDefault() 
    if (!routine.trim() || !selectedUser) return 

    setUsers(prev =>
      prev.map(u =>
        u.name === selectedUser
          ? { ...u, routines: [...u.routines, { text: routine, completed: false }] }
          : u
      )
    );

    setRoutine("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        background: "#fff",
        padding: "10px",
        borderRadius: "10px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
      }}
    >
      <input
        type="text"
        placeholder="Nouvelle routine..."
        value={routine}
        onChange={(e) => setRoutine(e.target.value)}
        style={{
          flex: 1,
          padding: "10px",
          border: "1px solid #ddd",
          borderRadius: "6px",
        }}
      />

      <Userlist users={users} selectedUser={selectedUser}
          onChange={setSelectedUser} />

      <button
        type="submit"
        style={{
          background: "linear-gradient(90deg, #a855f7, #ec4899)",
          color: "white",
          border: "none",
          padding: "10px 20px",
          borderRadius: "6px",
          cursor: "pointer",
        }}
      >
        Ajouter
      </button>
    </form>
  );
}

export default AddRoutine;
