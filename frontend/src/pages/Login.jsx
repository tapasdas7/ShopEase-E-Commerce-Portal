import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      setMessage(data.message || "Login failed.");
      if (response.ok) {
        localStorage.setItem("shopease-token", data.token);
        localStorage.setItem("shopease-user", JSON.stringify(data.user));
        window.dispatchEvent(new Event("auth-change"));
        navigate("/");
      }
    } catch (error) {
      setMessage("Could not connect to server. Start the backend first.");
    }
  }
  return (
    <div className="form-page">
      <form className="form-card" onSubmit={submit}>
        <h2>Welcome Back</h2>
        <p>Login to your ShopEase account</p>
        <label>Email address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button className="primary-button">Login</button>
        {message && <p className="form-message">{message}</p>}
        <p className="form-bottom">
          New to ShopEase? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </div>
  );
}
export default Login;
