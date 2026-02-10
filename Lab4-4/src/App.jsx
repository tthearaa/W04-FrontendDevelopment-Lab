import React, {useState} from "react";

function App() {
  const [list, setList] = useState(["Task 1"]);
  const [task, setTask] = useState('');

  const handleAdd = () => {
    if(!task.trim()) return;
    setList(prevList=>[...prevList, task])
  }

  const handleChange = (e) => {
    setTask(e.target.value);
  }





  return (
    <div>
      <input
        type="text"
        name="task"
        placeholder="Add the task..."
        onChange={handleChange}
      />

      <button onClick={handleAdd}>Add Item</button>
      <ul>
        {list.map((task, index)=>(
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
