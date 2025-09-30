import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:8080/api/tasks";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", completed: false });
  const [editingId, setEditingId] = useState(null);

  // Fetch tasks
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API_URL}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API_URL, form);
    }
    setForm({ title: "", description: "", completed: false });
    fetchTasks();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  const handleEdit = (task) => {
    setForm(task);
    setEditingId(task.id);
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">📝 Todo List</h1>

      {/* Task Form */}
      <form onSubmit={handleSubmit} className="card p-3 mb-4">
        <div className="mb-3">
          <input
            type="text"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="form-control"
            required
          />
        </div>
        <div className="mb-3">
          <textarea
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="form-control"
          />
        </div>
        <div className="form-check mb-3">
          <input
            type="checkbox"
            checked={form.completed}
            onChange={(e) => setForm({ ...form, completed: e.target.checked })}
            className="form-check-input"
            id="completedCheck"
          />
          <label htmlFor="completedCheck" className="form-check-label">
            Completed
          </label>
        </div>
        <button type="submit" className="btn btn-primary">
          {editingId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Task List */}
      <div className="row">
        {tasks.map((task) => (
          <div className="col-12 mb-3" key={task.id}>
            <div className="card p-3 d-flex justify-content-between align-items-center">
              <div>
                <h5 style={{ textDecoration: task.completed ? "line-through" : "none" }}>
                  {task.title}
                </h5>
                <p className="mb-0">{task.description}</p>
              </div>
              <div>
                <button
                  onClick={() => handleEdit(task)}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(task.id)}
                  className="btn btn-danger btn-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
