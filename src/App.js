// src/App.js
import React from "react";

function App() {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", padding: 40 }}>
      <h1>My Dummy React Site</h1>
      <p>This is a minimal React app deployed from Bitbucket to EC2 + Apache...</p>

      <hr />

      <p>Try the button:</p>
      <Counter />
    </div>
  );
}

function Counter() {
  const [n, setN] = React.useState(0);
  return (
    <div>
      <button onClick={() => setN((s) => s + 1)}>Click me</button>{" "}
      <strong>Clicked: {n}</strong>
    </div>
  );
}

export default App;