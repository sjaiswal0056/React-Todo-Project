function TodoList({ todos, deleteTask, editTask, toggleComplete }) {
  return (
    <div>
      {todos.map((todo, index) => (
        <div
          key={index}
          className="flex items-center justify-between border border-gray-400 p-3 my-2 rounded-lg"
        >
          
        
          <div className="flex items-center gap-3">

            <div
              onClick={() => toggleComplete(index)}
              className={`w-5 h-5 border-2 border-green-500 rounded-full cursor-pointer ${
                todo.completed ? "bg-green-500" : ""
              }`}
            ></div>

            <span
              className={`cursor-pointer ${
                todo.completed ? "line-through text-gray-400" : ""
              }`}
              onClick={() => toggleComplete(index)}
            >
              {todo.text}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => editTask(index)}
              className="bg-yellow-400 text-black px-2 py-1 rounded"
            >
              Edit
            </button>

            <button
              onClick={() => deleteTask(index)}
              className="bg-red-500 text-white px-2 py-1 rounded"
            >
              Delete
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}

export default TodoList;