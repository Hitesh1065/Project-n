// src/components/auth/LoginForm.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";

const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
  
    try {
      const result = await loginUser({ email, password });
  
      if (result.access_token) {
        login(result.access_token);
        navigate("/");
      } else {
        setError("Invalid email or password");
      }
  
    } catch (err) {
      setError(err.message || "Login failed");
    }
  
    setLoading(false);
  };

  return (
    <>
      <h1>Sign In</h1>

      <form onSubmit={handleSubmit} className="auth__form">
        <input
          type="email"
          placeholder="Email or phone number"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      {error && (
        <p style={{ color: "red", marginTop: "10px" }}>
          {error}
        </p>
      )}

      <p className="auth__switch">
        New to Netflix? <Link to="/signup">Sign up now</Link>
      </p>
    </>
  );
};

export default LoginForm;
