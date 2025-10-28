import React, { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState([]);

  const loadTasks = async () => {
    const res = await axios.get("https://todo-backend-nnoe.onrender.com/tasks");
    setData(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      <h1>All Tasks</h1>
      {data.length ? (
        data.map((t) => (
          <h3 key={t.id}>
            #{t.id} — {t.title} ({t.status})
          </h3>
        ))
      ) : (
        <p>No tasks found</p>
      )}
    </>
  );
}

export default Home;
