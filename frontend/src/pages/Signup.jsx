import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  async function submit(e) {
    e.preventDefault();
    setMessage("Please wait...");
    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await response.json();
      setMessage(data.message || "Signup failed.");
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
        <h2>Create Account</h2>
        <p>Join ShopEase today</p>
        <label>Your name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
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
          minLength="6"
          required
        />
        <button className="primary-button">Create Account</button>
        {message && <p className="form-message">{message}</p>}
        <p className="form-bottom">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
export default Signup;
