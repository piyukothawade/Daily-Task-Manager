function Sidebar({ setIsLoggedIn }) {
  const userEmail =
    localStorage.getItem("userEmail");

  const logout = () => {
    localStorage.removeItem("loggedIn");
    setIsLoggedIn(false);
  };

  return (
    <div
      className="
        w-full
        md:w-[260px]
        text-white
        p-5
        flex
        md:flex-col
        justify-between
        items-center
        md:items-start
        gap-5
      "
      style={{ backgroundColor: "var(--primary)" }}
    >

      {/* Left */}
      <div className="flex items-center gap-8 md:block">

        <h1 className="text-3xl font-bold md:mb-10">
          MyTasks
        </h1>

        <div className="hidden md:block space-y-5">

          <p className="cursor-pointer text-lg">
            Dashboard
          </p>

          <p className="cursor-pointer text-lg">
            Tasks
          </p>

        </div>

      </div>

      {/* Right / Bottom */}
      <div className="flex items-center gap-4 md:block w-full md:w-auto">

        {/* User Info */}
        <div className="hidden md:block mb-5 border-t border-white/20 pt-5">

          <p className="text-sm opacity-70">
            Logged in as
          </p>

          <p className="font-semibold break-words">
            {userEmail}
          </p>

        </div>

        {/* Logout */}
        <button
          onClick={logout}
          className="px-4 py-2 rounded-xl w-full md:w-auto"
          style={{ backgroundColor: "var(--danger)" }}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Sidebar;