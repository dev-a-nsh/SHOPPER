import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "../Component/InputField.jsx";
import "../CSS/LoginPage.css";

export default function LoginPage({ setMainUser, setUserId }) {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:8080/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);

  const handleLogin = () => {
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      setMainUser(user.username);
      setUserId(user.id);
      navigate("/product");
    } else {
      setMessage("❌ Invalid username or password");
    }
  };

  const handleRegister = () => {
    fetch("http://localhost:8080/users/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password })
    })
      .then(res => {
        if (res.ok) {
          setMessage("🎉 User registered successfully!");
          setIsRegister(false);
          return fetch("http://localhost:8080/users").then(r => r.json());
        } else {
          throw new Error("Failed to register user");
        }
      })
      .then(data => setUsers(data))
      .catch(err => setMessage("❌ " + err.message));
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{isRegister ? "Create Account" : "Welcome Back"}</h2>

        <form
          onSubmit={e => {
            e.preventDefault();
            isRegister ? handleRegister() : handleLogin();
          }}
        >
          <InputField
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
          />
          <InputField
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          <button type="submit">
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        <p>
          {isRegister ? (
            <>Already have an account? <span onClick={() => setIsRegister(false)}>Login here</span></>
          ) : (
            <>Don’t have an account? <span onClick={() => setIsRegister(true)}>Register here</span></>
          )}
        </p>

        {message && <p>{message}</p>}
      </div>
    </div>
  );
}
