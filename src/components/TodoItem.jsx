function TodoItem({ todo, deleteTodo, toggleComplete }) {
  return (
    <div className="todo-row">
      <span className={todo.completed ? "done" : ""}>
        {todo.title}
      </span>

      <button onClick={() => toggleComplete(todo.id)}>✓</button>

      <button onClick={() => deleteTodo(todo.id)}>DELETE</button>
    </div>
  );
}

export default TodoItem;