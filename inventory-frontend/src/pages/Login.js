import { useState } from "react";
import axios from "axios";
import { useStore } from "../store/useStore";

//const API_URL = "http://localhost:8000/api/";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setToken } = useStore();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/token/", { username, password });
      setToken(res.data.access, res.data.refresh);
      alert("Login success!");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl mb-4">Login</h2>
      <form onSubmit={handleLogin}>
        <input className="border p-2 mb-2 w-full"
               placeholder="Username"
               value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="border p-2 mb-2 w-full" type="password"
               placeholder="Password"
               value={password} onChange={e=>setPassword(e.target.value)} />
        <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Login</button>
      </form>
    </div>
  );
}
