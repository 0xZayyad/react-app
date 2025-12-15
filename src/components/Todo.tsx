import { useState } from "react";

const Todo = () => {
  const [todoList, setTodoList] = useState<string[]>([]);
  const [userInput, setUserInput] = useState("");

  const handleAddTodo = () => {
    if (!userInput) {
      alert("Please enter a value");
      return;
    }
    setTodoList([...todoList, userInput]);
    setUserInput("");
  };

  const handleResetTodo = () => {
    setTodoList([]);
  }

  return (
    <div>
      <h2>My To-do App </h2>
      <label>Enter Title</label> <br />
      <input
        type="text"
        name="title"
        placeholder="title"
        value={userInput}
        onChange={(e) => {
          console.log(e.target.value);
          setUserInput(e.target.value);
        }}
      />
      <button onClick={handleAddTodo}>Add</button>
      <button onClick={handleResetTodo}>Reset</button>
      <h3>List of todo</h3>
      <ol>
        {todoList.map((v, i) => (
          <li key={i}>{v}</li>
        ))}
      </ol>
    </div>
  );
};

export default Todo;
