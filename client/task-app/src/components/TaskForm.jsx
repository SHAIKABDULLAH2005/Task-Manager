import { useState } from "react";
import { createTask } from "../api/taskApi";

const TaskForm = ({ fetchTasks }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submitHandler = async (e) => {
    e.preventDefault();
    await createTask({ title, description });
    setTitle("");
    setDescription("");
    fetchTasks();
  };

  return (
    <form className="task-form" onSubmit={submitHandler}>
      <input
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button>Add Task</button>
    </form>
  );
};

export default TaskForm;
