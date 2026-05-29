import { useState, useEffect } from "react";

function TaskForm({
  addTask,
  editingTask,
  updateTask,
  setShowForm,
}) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
    }
  }, [editingTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const taskData = {
      id: editingTask ? editingTask.id : Date.now(),
      title,
      description,
      status: editingTask
        ? editingTask.status
        : "Pending",
    };

    if (editingTask) {
      updateTask(taskData);
    } else {
      addTask(taskData);
    }

    setTitle("");
    setDescription("");

    setShowForm(false);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >

      <h2 className="text-2xl font-bold">
        {editingTask ? "Edit Task" : "Add Task"}
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-3 rounded-xl outline-none"
        required
      />

      <textarea
        placeholder="Task Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border p-3 rounded-xl outline-none h-32"
        required
      />

      <button
        className="w-full text-white py-3 rounded-xl"
        style={{ backgroundColor: "var(--primary)" }}
      >
        {editingTask ? "Update Task" : "Add Task"}
      </button>

    </form>
  );
}

export default TaskForm;