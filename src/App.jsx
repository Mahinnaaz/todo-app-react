import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

function App() {

  // LOAD SAVED TODOS
const [todos, setTodos] = useState(() => {
  const saved = localStorage.getItem("todos");
  return saved ? JSON.parse(saved) : [];
});

const [filter, setFilter] = useState("all");

  // SAVE TODOS
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // ADD TODO
const addTodo = (text) => {
  const newTodo = {
    id: Date.now(),
    title: text,
    completed: false,
  };

  const updatedTodos = [...todos, newTodo];

  console.log("NEW TODOS:", updatedTodos);

  setTodos(updatedTodos);
};

  // DELETE
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // TOGGLE COMPLETE
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  // FILTER LOGIC
  const filteredTodos =
    filter === "completed"
      ? todos.filter((todo) => todo.completed)
      : todos;

  const completedCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="container">
      <h2 className="heading">MAHIN NAAZ TODOS</h2>

      <p className="counter">
        Total: {todos.length} | Completed: {completedCount}
      </p>

      <TodoForm addTodo={addTodo} />

      <div className="filters">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          ALL
        </button>

        <button
          className={filter === "completed" ? "active" : ""}
          onClick={() => setFilter("completed")}
        >
          COMPLETED
        </button>
      </div>

      <TodoList
        todos={filteredTodos}
        deleteTodo={deleteTodo}
        toggleComplete={toggleComplete}
      />
    </div>
  );
}

export default App;