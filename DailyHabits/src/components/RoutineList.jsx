import RoutineCard from "./RoutineCard";

function RoutineList({ routines, userName, onToggle, onDelete }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      {routines.map((r) => (
        <RoutineCard
          key={r.text}       
          routine={r}
          userName={userName}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default RoutineList;
