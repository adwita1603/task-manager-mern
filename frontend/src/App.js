import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/tasks");
      setTasks(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!task.trim()) return;

    try {
      await axios.post("http://localhost:5000/tasks", {
        task: task,
      });

      setTask("");
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  const toggleComplete = async (id, currentStatus) => {
    try {
      await axios.put(`http://localhost:5000/tasks/${id}`, {
        completed: !currentStatus,
      });

      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Task Manager</h1>

      <input
        type="text"
        placeholder="Enter Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <hr />

      {tasks.map((t) => (
        <div
          key={t._id}
          style={{
            marginBottom: "10px",
            display: "flex",
            gap: "10px",
            alignItems: "center",
          }}
        >
          <span
            style={{
              textDecoration: t.completed ? "line-through" : "none",
            }}
          >
            {t.task}
          </span>

          <button
            onClick={() => toggleComplete(t._id, t.completed)}
          >
            {t.completed ? "Undo" : "Complete"}
          </button>

          <button
            onClick={() => deleteTask(t._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;