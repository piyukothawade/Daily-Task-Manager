import { useState, useEffect } from "react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import SummaryCard from "../components/SummaryCard";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import Modal from "../components/Modal";

function Dashboard({ setIsLoggedIn }) {
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    const savedTasks =
      JSON.parse(localStorage.getItem("tasks")) || [];

    setTasks(savedTasks);
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const toggleStatus = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === "Pending"
                  ? "Completed"
                  : "Pending",
            }
          : task
      )
    );
  };

  const editTask = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const updateTask = (updatedTask) => {
    setTasks(
      tasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );

    setEditingTask(null);
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  return (
    <div className="flex flex-col md:flex-row min-h-screen">

      {/* Sidebar */}
      <Sidebar setIsLoggedIn={setIsLoggedIn} />

      {/* Main Content */}
      <div className="flex-1 p-4 md:p-8">

        <Header
          setShowForm={setShowForm}
          setEditingTask={setEditingTask}
        />

        {/* Dashboard Summary */}
        <div className="mb-8">

          <h2 className="text-2xl font-bold mb-5">
            Task Summary
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

            <SummaryCard
              title="Total Tasks"
              count={tasks.length}
              color="var(--primary)"
            />

            <SummaryCard
              title="Completed"
              count={completedTasks}
              color="var(--success)"
            />

            <SummaryCard
              title="Pending"
              count={pendingTasks}
              color="var(--warning)"
            />

          </div>
        </div>

        {/* Tasks Section */}
        <div>

          <div className="flex items-center justify-between mb-5">

            <h2 className="text-2xl font-bold">
              Your Tasks
            </h2>

            <p
              className="text-sm"
              style={{ color: "var(--text-light)" }}
            >
              {tasks.length} Tasks
            </p>

          </div>

          {tasks.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl text-center shadow">

              <h3 className="text-2xl font-semibold mb-2">
                No Tasks Yet
              </h3>

              <p
                style={{ color: "var(--text-light)" }}
              >
                Click on "Add Task" to create your first task.
              </p>

            </div>
          ) : (
            <TaskList
              tasks={tasks}
              deleteTask={deleteTask}
              toggleStatus={toggleStatus}
              editTask={editTask}
            />
          )}

        </div>

      </div>

      {/* Modal */}
      {showForm && (
        <Modal setShowForm={setShowForm}>

          <TaskForm
            addTask={addTask}
            editingTask={editingTask}
            updateTask={updateTask}
            setShowForm={setShowForm}
          />

        </Modal>
      )}
    </div>
  );
}

export default Dashboard;