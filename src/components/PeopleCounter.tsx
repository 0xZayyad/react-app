import { useState } from "react";

function PeopleCounter() {
  const [count, setCount] = useState(0);

  const enterRoom = () => {
    setCount(count + 1);
  };

  const exitRoom = () => {
    if (count > 0) {
      setCount(count - 1);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>People in the Room</h2>
      <h1>{count}</h1>

      <button onClick={enterRoom}>➕ Enter</button>
      <button onClick={exitRoom} style={{ marginLeft: "10px" }}>
        ➖ Exit
      </button>
    </div>
  );
}

export default PeopleCounter;
