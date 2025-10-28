import React, { useState } from "react";
import axios from "axios";

function Delete() {
  const [id, setId] = useState("");
  const [msg, setMsg] = useState("");

  const handleDelete = async () => {
    const res = await axios.delete(`https://todo-backend-nnoe.onrender.com/tasks/${id}`);
    setMsg(res.data.msg);
  };

  return (
    <>
      <h1>Delete Task</h1>
      <input
        type="number"
        placeholder="Task ID"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <button onClick={handleDelete}>Delete</button>
      {msg && <p>{msg}</p>}
    </>
  );
}

export default Delete;
