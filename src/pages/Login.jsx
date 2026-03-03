import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/Login.css";

function Login() {
  const { role } = useParams();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    console.log("Role:", role);
    console.log("Email:", email);
    console.log("Password:", password);

    // Temporary redirect (until backend is ready)
    if (role === "doctor") {
      navigate("/doctor-dashboard");
    } else {
      navigate("/donor-dashboard");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>{role === "doctor" ? "Doctor Login" : "Donor Login"}</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            Login
          </button>
        </form>

        <p className="back-home" onClick={() => navigate("/")}>
          ← Back to Home
        </p>
      </div>
    </div>
  );
}

export default Login;