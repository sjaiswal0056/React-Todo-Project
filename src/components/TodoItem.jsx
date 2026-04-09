function TodoItem({ todo, index, deleteTask, editTask, toggleComplete }) {
  return (
    <div style={{ margin: "10px" }}>
      <span
        onClick={() => toggleComplete(index)}
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
          cursor: "pointer"
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => editTask(index)}>✏️</button>
      <button onClick={() => deleteTask(index)}>🗑️</button>
    </div>
  );
}

export default TodoItem;