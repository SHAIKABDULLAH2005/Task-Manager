import TaskCard from "./TaskCard";

const TaskList = ({ tasks, fetchTasks }) => {
  if (!tasks.length) return <p>No tasks available</p>;

  return (
    <div>
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          fetchTasks={fetchTasks}
        />
      ))}
    </div>
  );
};

export default TaskList;
