import RoutineList from "./RoutineList";

function UserCard({ user, onToggle, onDelete }) {
  const completed = user.routines.filter(r => r.completed).length;
  const total = user.routines.length;
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div
      style={{
        width: 250,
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
          }}
        />
        <h3>{user.name}</h3>

        {/* Barre de progression */}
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
            }}
          />
        </div>
      </div>

      {/* Liste des routines */}
      <RoutineList
        routines={user.routines}
        userName={user.name}
        onToggle={onToggle}
        onDelete={onDelete}
        
      />
    </div>
  );
}

export default UserCard;