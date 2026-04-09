import { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [task, setTask] = useState("");
  const [search, setSearch] = useState("");

  const [showPopup, setShowPopup] = useState(false);
  const [popupAction, setPopupAction] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const [todos, setTodos] = useState(() => {
    try {
      const data = JSON.parse(localStorage.getItem("todos"));
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  });

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = () => {
    if (task.trim() === "") return;

    setShowPopup(true);
    setPopupAction(editIndex !== null ? "edit" : "add");
  };

  const deleteTask = (index) => {
    setShowPopup(true);
    setPopupAction("delete");
    setSelectedIndex(index);
  };

  const editTask = (index) => {
    setTask(todos[index].text);
    setEditIndex(index);
  };

  const toggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const handleYes = () => {
    if (popupAction === "delete") {
      setTodos(todos.filter((_, i) => i !== selectedIndex));
    }

    if (popupAction === "edit") {
      const updated = [...todos];
      updated[editIndex].text = task;
      setTodos(updated);
      setEditIndex(null);
      setTask("");
    }

    if (popupAction === "add") {
      setTodos([...todos, { text: task, completed: false }]);
      setTask("");
    }

    setShowPopup(false);
  };

  const handleNo = () => {
    setShowPopup(false);
  };

  const completedCount = todos.filter(t => t.completed).length;

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[rgb(159,114,114)] text-white flex justify-center">
      
      <div className="w-[400px] pt-5">

        <div className="flex justify-between items-center border border-gray-400 p-5 mb-5 rounded-xl">
          <div>
            <h2 className="text-xl font-semibold">Task Done</h2>
            <p>Keep it up</p>
          </div>

          <div className="bg-green-500 w-20 h-20 rounded-full flex items-center justify-center text-lg">
            {completedCount}/{todos.length}
          </div>
        </div>

        <TodoInput
          task={task}
          setTask={setTask}
          handleSubmit={handleSubmit}
          editIndex={editIndex}
        />

        <div className="mb-4">
          <input
            type="text"
            placeholder="Search task..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-2 rounded-md text-black"
          />
        </div>

        <TodoList
          todos={filteredTodos}
          deleteTask={deleteTask}
          editTask={editTask}
          toggleComplete={toggleComplete}
        />

        {showPopup && (
          <div className="fixed top-0 left-0 w-full h-full bg-black/70 flex items-center justify-center">
            <div className="bg-white text-black p-5 rounded-xl text-center">
              <p className="mb-4">
                {popupAction === "delete" && "Are You Sure to Delete This Task?"}
                {popupAction === "add" && "Add this task?"}
                {popupAction === "edit" && "Update this task?"}
              </p>

              <button
                onClick={handleYes}
                className="bg-green-500 text-white px-4 py-1 rounded mr-2"
              >
                Yes
              </button>

              <button
                onClick={handleNo}
                className="bg-red-500 text-white px-4 py-1 rounded"
              >
                No
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;