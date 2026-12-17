
import { useState, useEffect } from "react";

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [task, setTask] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  function handleSubmit(event) {
    event.preventDefault();

    if (task.trim() === "") return;

    if (editId !== null) {
      setTodos(todos.map((item) =>
        item.id === editId ? { ...item, text: task } : item
      ));
      setEditId(null);
    } else {
      setTodos([...todos, {
        id: Date.now(),
        text: task
      }]);
    }

    setTask("");
  }

  function handleEdit(id) {
    const selectedTask = todos.find((item) => item.id === id);
    setTask(selectedTask.text);
    setEditId(id);
  }

  function handleDelete(id) {
    setTodos(todos.filter((item) => item.id !== id));

    if (editId === id) {
      setEditId(null);
      setTask("");
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-12">

      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6">

        <h1 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          TODO APP
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">

          <input
            type="text"
            value={task}
            onChange={(event) => setTask(event.target.value)}
            placeholder="Enter Your Task"
            className="flex-1 min-w-0 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-indigo-500"
          />

          <button
            type="submit"
            className="bg-indigo-600 text-white px-5 rounded-lg hover:bg-indigo-700"
          >
            {editId !== null ? "Update" : "Add"}
          </button>

        </form>

        <p className="text-sm text-gray-500 mb-4">
          Total Tasks: {todos.length}
        </p>

        <ul className="space-y-3">

          {todos.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-3 bg-slate-50 border border-gray-200 rounded-lg p-3"
            >

              <span className="flex-1 break-all text-gray-800">
                {item.text}
              </span>

              <button
                onClick={() => handleEdit(item.id)}
                className="bg-amber-400 hover:bg-amber-500 text-white px-3 py-2 rounded-md text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(item.id)}
                className="bg-rose-500 hover:bg-rose-600 text-white px-3 py-2 rounded-md text-sm"
              >
                Delete
              </button>

            </li>
          ))}

        </ul>

        {todos.length === 0 && (
          <p className="text-center text-gray-400 py-8">
            No tasks added yet!
          </p>
        )}

      </div>

    </div>
  );
}

export default App;
