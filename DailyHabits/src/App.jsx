import './App.css';
import { useState, useEffect } from 'react';
import AddRoutine from './components/AddRoutineForm';
import UserCard from './components/UserCard';  

function App() {
  const [users, setUsers] = useState(() => {
    const stored = localStorage.getItem("users");
    return stored ? JSON.parse(stored) : [
      { 
        name: "wijdane", 
        routines: [
          { text: "marcher 5 000 pas", completed: false },
          { text: "Lecture", completed: true }
        ],
        image: "/Photo profile.jpg"
      },
      { 
        name: "Bob", 
        routines: [
          { text: "🏃‍♂️ Faire du sport 30 min", completed: false }
        ],
        image: "https://cdn.pixabay.com/photo/2024/05/15/19/48/handsome-8764410_640.png"
      },
      { 
        name: "Sofia", 
        routines: [],
        image: "https://thumbs.dreamstime.com/z/portrait-beautiful-girl-long-hair-portrait-beautiful-girl-long-hair-summer-background-face-fair-246592015.jpg?ct=jpeg"
      },
    ];
  });

  useEffect(() => {
    console.log("Saving to localStorage:", users);
    localStorage.setItem("users", JSON.stringify(users));
  }, [users]);

  

  const toggleRoutine = (userName, routineText) => {
    setUsers(prev =>
      prev.map(u =>
        u.name === userName
          ? {
              ...u,
              routines: u.routines.map(r =>
                r.text === routineText ? { ...r, completed: !r.completed } : r
              )
            }
          : u
      )
    );
  };

  const deleteRoutine = (userName, routineText) => {
    setUsers(prev =>
      prev.map(u =>
        u.name === userName
          ? { ...u, routines: u.routines.filter(r => r.text !== routineText) }
          : u
      )
    );
  };

  return (
    <div>
      <h1 className="text-5xl font-bold text-purple-700 p-4 mt-10 text-center">
        Daily Habits Tracker
      </h1>
      <AddRoutine users = {users} setUsers={setUsers} />
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", marginTop: 20, justifyContent: "center" ,alignItems: "center"}}>
        {users.map(u => (
          <UserCard 
            key={u.name} 
            user={u} 
            onToggle={toggleRoutine} 
            onDelete={deleteRoutine} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;
