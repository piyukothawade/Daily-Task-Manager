function Header({ setShowForm, setEditingTask }) {
  const openAddModal = () => {
    setEditingTask(null);
    setShowForm(true);
  };

  return (
    <div
      className="
        flex
        flex-col
        sm:flex-row
        justify-between
        sm:items-center
        gap-5
        mb-8
      "
    >

      <div>
        <h1 className="text-3xl font-bold">
          Hello, User 👋
        </h1>

        <p style={{ color: "var(--text-light)" }}>
          Manage your daily tasks
        </p>
      </div>

      <button
        onClick={openAddModal}
        className="text-white px-5 py-3 rounded-2xl w-full sm:w-auto"
        style={{ backgroundColor: "var(--primary)" }}
      >
        Add Task
      </button>

    </div>
  );
}

export default Header;