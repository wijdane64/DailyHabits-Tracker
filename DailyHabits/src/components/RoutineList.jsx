import RoutineCard from "./RoutineCard";

function RoutineList({ routines, userName, onToggle, onDelete }) {
  return (
    <div>
      {routines.map((r, i) => (
        <RoutineCard
          key={i}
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