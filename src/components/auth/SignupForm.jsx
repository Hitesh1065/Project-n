// src/components/auth/SignupForm.jsx

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signupUser } from "../../utils/api";

const SignupForm = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    console.log("Signup button clicked");
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await signupUser({ email, password });

      if (result.message) {
        navigate("/login");
      } else {
        setError("Signup failed. Try a different email.");
      }
    } catch (err) {
      setError("Server error. Please try again.");
    }

    setLoading(false);
  };

  return (
    <>
      <h1>Sign Up</h1>

      <form onSubmit={handleSubmit} className="auth__form">
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      <p className="auth__switch">
        Already have an account? <Link to="/login">Sign in</Link>
      </p>
    </>
  );
};

export default SignupForm;
