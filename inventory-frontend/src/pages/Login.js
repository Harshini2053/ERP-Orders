import { useState } from "react";
import axios from "axios";
import { useStore } from "../store/useStore";
import { useNavigate } from "react-router-dom";
import "./Login.css";


//const API_URL = "http://localhost:8000/api/";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setToken } = useStore();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/token/", { username, password });
      setToken(res.data.access, res.data.refresh);
      alert("Login success!");
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="page-container">
      <h2 className="text-2xl mb-4">Login</h2>
      <form onSubmit={handleLogin}>
        <input className="border p-2 mb-2 w-full"
               placeholder="Username" style={{ display: "block", marginBottom: "10px" }} 
               value={username} onChange={e=>setUsername(e.target.value)} />
        <input className="border p-2 mb-2 w-full" type="password"
               placeholder="Password" style={{ display: "block", marginBottom: "10px" }} 
               value={password} onChange={e=>setPassword(e.target.value)}  />
        <button className="bg-blue-500 text-white px-4 py-2 rounded" type="submit">Login</button>
      </form>
    </div>
  );
}
