import './App.css'
import { useState } from 'react';
import AddRoutine from './AddRoutineForm';

function App() {
  return (
    <div>
      <h1 className="text-5xl font-bold text-purple-700 p-4 mt-15 text-center ">
        Daily Habits Tracker
      </h1>
      <AddRoutine />
    </div>
  );
}

export default App;
