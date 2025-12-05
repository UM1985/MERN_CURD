import 'bootstrap/dist/css/bootstrap.min.css';


import { useEffect, useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";

const API = "http://localhost:5000/api/task"; // backend url

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);

  const { register, handleSubmit, reset, setValue } = useForm();

  // fetch tasks
  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data.tasks);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // create or update task
  const onSubmit = async (data) => {
    if (editId) {
      await axios.put(`${API}/${editId}`, data);
      setEditId(null);
    } else {
      await axios.post(API, data);
    }
    reset();
    fetchTasks();
  };

  // delete task
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  // set values to form for update
  const handleEdit = (task) => {
    setEditId(task._id);
    setValue("category", task.category);
    setValue("title", task.title);
  };

  return (
    <div className="container py-5">

      <h1 className="text-center mb-4 fw-bold">📝 Task Manager</h1>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="card p-4 shadow-lg">
        <input
          type="text"
          placeholder="Enter Category..."
          {...register("category", { required: true })}
          className="form-control mb-3"
        />

        <input
          type="text"
          placeholder="Enter Title..."
          {...register("title", { required: true })}
          className="form-control mb-3"
        />

        <button className="btn btn-primary w-100">
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* Task list */}
      <div className="mt-5">
        {tasks.length === 0 ? (
          <p className="text-center text-muted">No tasks added yet...</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="d-flex justify-content-between align-items-center p-3 shadow-sm rounded mb-3 bg-white task-card"
              style={{ transition: "0.3s" }}
            >
              <div>
                <span className="badge text-bg-primary">{task.category}</span>
                <span className="ms-2">{task.title}</span>
              </div>
              <div>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(task)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(task._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Hover effect styling */}
      <style>
        {`
          .task-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  );
}
