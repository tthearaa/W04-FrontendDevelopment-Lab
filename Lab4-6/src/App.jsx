import React from 'react'
import { useState } from 'react';

const StatusBadge = ({active, onToggle})=>(
  <button onClick={onToggle}>{active ? "Done": "Pending"}</button>
);

const App = () => {
  const [isDone, setIsDone] = useState(false);
  return (
   <StatusBadge active={isDone} onToggle={()=>setIsDone(!isDone)} />
  )
}

export default App