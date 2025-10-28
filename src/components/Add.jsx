import React, { useState } from "react";
import axios from "axios";

function Add() {
  const [task, setTask] = useState({ id: 0, title: "", status: "Pending" });
  const [msg, setMsg] = useState("");

  const handleAdd = async () => {
    const res = await axios.post("https://todo-backend-nnoe.onrender.com/tasks", task);
    setMsg(res.data.msg);
  };

  return (
    <>
      <h1>Add Task</h1>
      <input
        type="number"
        placeholder="Task ID"
        value={task.id}
        onChange={(e) => setTask({ ...task, id: e.target.value })}
      />
      <input
        type="text"
        placeholder="Task Title"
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
      <button onClick={handleAdd}>Add</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Add;
