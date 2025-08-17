import React, { useState } from "react";

// Child component that uses props
function Greeting({ name }) {
  return <h2>Hello, {name}! 👋</h2>;
}

// Parent component that uses state + passes props
export default function App() {
  // State example
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Basic React Component Example</h1>

      <Greeting name="Rishabh" />

      <p>You clicked {count} times.</p>
      <button onClick={() => setCount(count + 1)}>
        Click Me
      </button>
    </div>
  );
}
