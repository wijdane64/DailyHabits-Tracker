import { useState } from "react";
import Userlist from "./UserList"; 
function AddRoutine  ({onAddRoutine}) {
  const [routine, setRoutine] = useState("");
  const [user, setUser] = useState("Sofia");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (routine.trim() === "") return;
    console.log("Nouvelle routine:", routine, "Utilisateur:", user);

    setRoutine("");
  };

  return (
    <form
      onSubmit ={onAddRoutine}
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

    
      <Userlist value={user} onChange={setUser} />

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