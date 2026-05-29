import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  deleteTask,
  toggleStatus,
  editTask,
}) {
  return (
    <div
      className="
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-3
        gap-5
      "
    >
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleStatus={toggleStatus}
          editTask={editTask}
        />
      ))}
    </div>
  );
}

export default TaskList;