function TodoInput({ task, setTask, handleSubmit, editIndex }) {
  return (
    <div className="flex gap-2 mb-5">
      <input
        type="text"
        placeholder="Write your next task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        className="flex-1 p-2 rounded-md text-black"
      />

      <button
        onClick={handleSubmit}
        className="bg-green-500 text-white px-4 py-2 rounded-md"
      >
        {editIndex !== null ? "Update" : "+"}
      </button>
    </div>
  );
}

export default TodoInput;