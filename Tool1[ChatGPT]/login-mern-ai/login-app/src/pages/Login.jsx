import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

/**
 * Login Page Component
 * Allows users to log in using email and password
 * Handles validation, API calls, JWT storage, and error feedback
 */
const Login = () => {
  const navigate = useNavigate();

  // -------- Form state --------
  const [email, setEmail] = useState("");        // Email input
  const [password, setPassword] = useState("");  // Password input

  // -------- UI state --------
  const [error, setError] = useState("");        // Error messages
  const [loading, setLoading] = useState(false); // Loading spinner
  const [success, setSuccess] = useState("");    // Success messages

  // -------- Form Validation Function --------
  /**
   * Validates email and password fields
   * Returns an error string if invalid, otherwise empty string
   */
  const validateForm = () => {
    if (!email || !password) return "Email and password are required";

    // Simple email regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Enter a valid email";

    //  [Previous ] Password: min 8 chars, 1 upper, 1 lower, 1 number, 1 special char
    // In the login we don’t care about password complexity, we display api error for invalid password
    // no password complexity here

    return ""; // No errors
  };

  // -------- Handle Form Submission --------
  /**
   * Submits login form to backend API
   * Validates inputs before calling API
   * Saves JWT token in localStorage on success
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setError("");
    setSuccess("");

    // Validate form
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      // Call backend login endpoint
      const response = await api.post("/auth/login", { email, password });

      // Save JWT token to localStorage for authenticated requests
      localStorage.setItem("token", response.data.token);
      setSuccess("Login successful!");

      // Clear form inputs
      setEmail("");
      setPassword("");

      // Optional: redirect to dashboard after login
      // navigate("/dashboard");

    } catch (err) {
      // Show API error messages or fallback
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Login</h2>

      {/* Display validation or API errors */}
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      {/* Login Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {/* Navigation to Register page */}
      <p>
        Don't have an account?{" "}
        <span className="link" onClick={() => navigate("/register")}>
          Register
        </span>
      </p>
    </div>
  );
};

export default Login;