import React from "react";

const TaskItem = () => <li>Individual Task</li>;

const TaskContainer = () => {
  return (
    <fieldset>
      <lengend>My List</lengend>
      {Array.from({length: 3}, ()=><TaskItem />)}
    </fieldset>
  );
};
const App = () => {
  return <TaskContainer />;
};

export default App;
