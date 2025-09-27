function RoutineCard({ routine, userName, onToggle, onDelete }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 8,
        padding: "5px 10px",
        background: routine.completed ? "#d6f5d6" : "#f9f9f9",
        borderRadius: 6,
      }}
    >
      <span style={{ textDecoration: routine.completed ? "line-through" : "none" }}>
        {routine.text}
      </span>
      <div style={{ display: "flex", gap: 5 }}>
        <button
          onClick={() => onToggle(userName, routine.text)}
          style={{
            background: routine.completed ? "yellow" :  "#da84eeff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            padding: "3px 6px",
          }}
        >
          {routine.completed ? "Annuler" : "Fait"}
        </button>
        <button
          onClick={() => onDelete(userName, routine.text)}
          style={{
            background: "#ff8080",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            padding: "3px 6px",
          }}
        >
          suprimer
        </button>
      </div>
    </div>
  );
}

export default RoutineCard;