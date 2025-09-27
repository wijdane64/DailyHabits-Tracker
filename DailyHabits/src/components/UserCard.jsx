import RoutineList from "./RoutineList";

function UserCard({ user, onToggle, onDelete }) {
  if (!user) return null; 

  const routines = user.routines || [];
  const completed = routines.filter(r => r.completed).length;
  const total = routines.length;
  const progress = total > 0 ? Math.min((completed / total) * 100, 100) : 0;

  return (
    <div
      style={{
        width: 400,
        height: 400,
        background: "#fff",
        borderRadius: 12,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        padding: 15,
      }}
    >
  
      <div style={{ textAlign: "center" }}>
        <img
          src={user.image}
          alt={user.name}
          style={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            objectFit: "cover",
            marginBottom: 10,
            display: "block",
            margin: "auto",
          }}
        />
        <h3>{user.name}</h3>

        <div
          style={{
            height: 10,
            background: "#eee",
            borderRadius: 5,
            margin: "10px 0",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "#967AF9",
              borderRadius: 5,
              transition: "width 0.3s ease",
            }}
          />
        </div>
       
      </div>

      {routines.length === 0 ? (
        <p style={{ textAlign: "center", color: "#888", fontSize: 14 }}>
          Aucune routine
        </p>
      ) : (
        <RoutineList
          routines={routines}
          userName={user.name}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      )}
    </div>
  );
}

export default UserCard;
