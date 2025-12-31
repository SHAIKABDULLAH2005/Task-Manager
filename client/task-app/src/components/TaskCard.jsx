import { updateTask, deleteTask } from "../api/taskApi";

const TaskCard = ({ task, fetchTasks }) => {
  const handleStatus = async (e) => {
    await updateTask(task._id, { status: e.target.value });
    fetchTasks();
  };

  const handleUpdate = async () => {
  try {
    const token = localStorage.getItem("token"); // or wherever you store JWT
    const updated = await updateTask(task.id, { completed: !task.completed }, token);
    console.log("Task updated:", updated);
  } catch (err) {
    console.error(err);
  }
};

 const handleDelete = async (id) => {
  try {
    await deleteTask(id);
    alert("Task deleted!");
    // optionally refresh tasks
  } catch (err) {
    alert(err.response?.data?.message || "Failed to delete task");
  }
};

  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="task-meta">
        <span>{task.status}</span>
        <span>{task.priority}</span>
      </div>

      <div className="task-actions">
        <select value={task.status} onChange={handleStatus}>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
};

export default TaskCard;
