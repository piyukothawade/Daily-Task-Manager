function TaskCard({
  task,
  deleteTask,
  toggleStatus,
  editTask,
}) {
  return (
    <div className="bg-white p-5 rounded-3xl shadow">

      <div className="flex justify-between items-center mb-4">

        <h3 className="text-xl font-semibold">
          {task.title}
        </h3>

        <span
          className="px-3 py-1 rounded-full text-sm"
          style={{
            backgroundColor:
              task.status === "Completed"
                ? "var(--success-bg)"
                : "var(--warning-bg)",

            color:
              task.status === "Completed"
                ? "var(--success)"
                : "var(--warning)",
          }}
        >
          {task.status}
        </span>

      </div>

      <p
        className="mb-5"
        style={{ color: "var(--text-light)" }}
      >
        {task.description}
      </p>

      <div className="flex flex-wrap gap-3">

        <button
          onClick={() => toggleStatus(task.id)}
          className="text-white px-4 py-2 rounded-xl"
          style={{ backgroundColor: "var(--success)" }}
        >
          Toggle
        </button>

        <button
          onClick={() => editTask(task)}
          className="text-white px-4 py-2 rounded-xl"
          style={{ backgroundColor: "#3b82f6" }}
        >
          Edit
        </button>

        <button
          onClick={() => deleteTask(task.id)}
          className="text-white px-4 py-2 rounded-xl"
          style={{ backgroundColor: "var(--danger)" }}
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default TaskCard;