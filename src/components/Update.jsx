import React, { useState } from "react";
import axios from "axios";

function Update() {
  const [task, setTask] = useState({ id: 0, title: "", status: "" });
  const [msg, setMsg] = useState("");

  const handleUpdate = async () => {
    const res = await axios.put(`https://todo-backend-nnoe.onrender.com/tasks/${task.id}`, {
      title: task.title,
      status: task.status
    });
    setMsg(res.data.msg);
  };

  return (
    <>
      <h1>Update Task</h1>
      <input
        type="number"
        placeholder="Task ID"
        value={task.id}
        onChange={(e) => setTask({ ...task, id: e.target.value })}
      />
      <input
        type="text"
        placeholder="New Title"
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })}
      />
      <select
        value={task.status}
        onChange={(e) => setTask({ ...task, status: e.target.value })}
      >
        <option>Pending</option>
        <option>Done</option>
      </select>
      <button onClick={handleUpdate}>Update</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Update;
