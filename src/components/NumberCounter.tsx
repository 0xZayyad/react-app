import { useEffect, useState } from "react";

function NumberCounter() {
  const [counter, setCounter] = useState(0);

  const handleClick = () => {
    setCounter(counter + 1);
  };

  const handleReset = () => {
    setCounter(0);
  };

  useEffect(() => {
    alert(`Counter change: ${counter}`);
  }, []);

  return (
    <div>
      <h1>My Couter NumberCounter</h1>
      <h3>{counter}</h3>
      <button onClick={handleClick}>Count</button>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

export default NumberCounter;
