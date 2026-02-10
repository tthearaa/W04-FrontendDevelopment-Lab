import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  const items = ["Apple", "Banana", "Cherry"];

  const filteredItems = items.filter((item) => item.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <input onChange={(e) => setSearch(e.target.value)} />
      {filteredItems.map((val, i)=><li key={i}>{val}</li>)}
    </div>
  );
}

export default App;
