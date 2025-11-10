import React, { useState, useContext } from "react";
import LoginContext from "./UserContext";// ✅ make sure it's a named export

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { setUser } = useContext(LoginContext);

    const user = {
      username:"nikhil",
      password:"123456"
    }

  const handleSubmit = (e) => {
    e.preventDefault();

    // validate credentials against hardcoded user
    if (username === user.username && password === user.password) {
      // set user state when credentials match
      setUser({ username, password });
    } else {
      // show an error for invalid credentials
      alert("Wrong username or password");
    }
  };

  return (
    <div>
      <h2 className='text-xl font-semibold mb-4'>Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Username</label>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Password</label>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
