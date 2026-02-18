import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

/**
 * Register Page Component
 * Allows users to create a new account with name, email, and password
 * Handles input validation, API calls, success/error feedback, and redirects
 */
const Register = () => {
  const navigate = useNavigate();

  // -------- Form State --------
  const [name, setName] = useState("");        // Name input
  const [email, setEmail] = useState("");      // Email input
  const [password, setPassword] = useState(""); // Password input

  // -------- UI State --------
  const [error, setError] = useState("");      // Error messages from validation or API
  const [loading, setLoading] = useState(false); // Loading state for API call
  const [success, setSuccess] = useState("");   // Success messages

  // -------- Form Validation --------
  /**
   * Validates name, email, and password fields
   * Returns an error string if validation fails, otherwise empty string
   */
  const validateForm = () => {
    if (!name || !email || !password) return "All fields are required";

    // Basic email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Enter a valid email";

    // Password: min 8 chars, 1 upper, 1 lower, 1 number, 1 special char
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!passwordRegex.test(password)) 
    return "Password must be at least 8 characters and include uppercase, lowercase, number, and special character";
    //[Manual Improvement] Previously it only checked for minimum length, now it also checks for complexity using regex

    return ""; // No validation errors
  };

  // -------- Handle Form Submission --------
  /**
   * Submits registration form to backend
   * Validates inputs, calls API, handles errors, displays success message
   */
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Reset messages
    setError("");
    setSuccess("");

    // Validate form inputs
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      // Call backend registration endpoint
      await api.post("/auth/register", { name, email, password });

      setSuccess("Registration successful! Redirecting to login...");

      // Clear form fields
      setName("");
      setEmail("");
      setPassword("");

      // Redirect to login page after 2 seconds
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      // Display API error or fallback message
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Register</h2>

      {/* Display errors and success messages */}
      {error && <p className="error">{error}</p>}
      {success && <p className="success">{success}</p>}

      {/* Registration Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      {/* Navigation to Login page */}
      <p>
        Already have an account?{" "}
        <span className="link" onClick={() => navigate("/login")}>
          Login
        </span>
      </p>
    </div>
  );
};

export default Register;