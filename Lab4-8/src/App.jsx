import { useState } from "react";

const ColorPicker = ({ onColorChange }) => (
  <input type="color" onChange={(e) => onColorChange(e.target.value)} />
);

function App() {
  const [bg, setBg] = useState("#ffffff");
  return (
    <div style={{ backgroundColor: bg, height: "100vh", width: "40vw"}}>
      <ColorPicker onColorChange={setBg} />
    </div>
  );
}

export default App;
