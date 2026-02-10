import React, {useState} from 'react'

const TaskItem = ({name, onRemove}) => (
  <li>{name} <button onClick={onRemove}>Delete</button></li>
);

const App = () => {

  const [tasks, setTasks] = useState(["React", "JSX", "Props"]);

  const removeTask = (index) => {
    setTasks(tasks.filter((_, id) => index != id))
  };

  return (
    <ul>
      {tasks.map((t, i)=>(
        <TaskItem key={i} name={t} onRemove={()=>removeTask(i)} />
      ))}
    </ul>
  );
}

export default App