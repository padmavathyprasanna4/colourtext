// App.jsx
import React from "react";
import ColorText from "./components/Color";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Mini Project 3: Colorful Text</h1>

      <ColorText text="Hello Red!" color="red" />
      <ColorText text="Hello Blue!" color="blue" />
      <ColorText text="Hello Green!" color="green" />
      <ColorText text="Custom Hex Color!" color="#18c493ff" />
    </div>
  );
};

export default App;
