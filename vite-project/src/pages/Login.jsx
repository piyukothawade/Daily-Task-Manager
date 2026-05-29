import { useState } from "react";

function Login({ setIsLoggedIn }) {
  const [email, setEmail] = useState("");

  const handleLogin = () => {
    localStorage.setItem("loggedIn", true);
    localStorage.setItem("userEmail", email);

    setIsLoggedIn(true);
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-3xl shadow-lg w-[350px]">

        <h1
          className="text-3xl font-bold text-center mb-6"
          style={{ color: "var(--primary)" }}
        >
          Task Dashboard
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-xl mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 rounded-xl mb-4 outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full text-white p-3 rounded-xl"
          style={{ backgroundColor: "var(--primary)" }}
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default Login;