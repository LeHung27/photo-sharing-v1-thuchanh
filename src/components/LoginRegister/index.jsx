import React, { useState } from "react";
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Tabs,
  Tab,
  CircularProgress,
  Alert,
} from "@mui/material";
import "./styles.css";

/**
 * LoginRegister component
 * Provides login and registration functionality
 */
function LoginRegister({ onLoginSuccess }) {
  const [tabValue, setTabValue] = useState(0); // 0 for login, 1 for register
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Login form state
  const [loginForm, setLoginForm] = useState({
    login_name: "",
    password: "",
  });

  // Register form state
  const [registerForm, setRegisterForm] = useState({
    login_name: "",
    password: "",
    password_confirm: "",
    first_name: "",
    last_name: "",
    location: "",
    description: "",
    occupation: "",
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setError(null);
    setSuccessMessage(null);
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!loginForm.login_name.trim() || !loginForm.password.trim()) {
      setError("Login name and password are required");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login_name: loginForm.login_name,
          password: loginForm.password,
        }),
        credentials: "include",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Login failed");
      }

      const user = await response.json();
      onLoginSuccess(user);
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    // Validate form
    if (!registerForm.login_name.trim()) {
      setError("Login name is required");
      return;
    }
    if (!registerForm.password.trim()) {
      setError("Password is required");
      return;
    }
    if (registerForm.password !== registerForm.password_confirm) {
      setError("Passwords do not match");
      return;
    }
    if (!registerForm.first_name.trim()) {
      setError("First name is required");
      return;
    }
    if (!registerForm.last_name.trim()) {
      setError("Last name is required");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch("http://localhost:5000/user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login_name: registerForm.login_name,
          password: registerForm.password,
          first_name: registerForm.first_name,
          last_name: registerForm.last_name,
          location: registerForm.location,
          description: registerForm.description,
          occupation: registerForm.occupation,
        }),
        credentials: "include",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Registration failed");
      }

      const user = await response.json();
      setSuccessMessage("Registration successful! Please login with your account.");
      
      // Clear form
      setRegisterForm({
        login_name: "",
        password: "",
        password_confirm: "",
        first_name: "",
        last_name: "",
        location: "",
        description: "",
        occupation: "",
      });

      // Switch to login tab after a delay
      setTimeout(() => {
        setTabValue(0);
        setSuccessMessage(null);
      }, 2000);
    } catch (err) {
      setError(err.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "80vh", padding: "20px" }}>
      <Paper sx={{ width: "100%", maxWidth: 500, padding: "30px" }}>
        <Typography variant="h4" gutterBottom align="center">
          Photo Sharing App
        </Typography>

        <Tabs value={tabValue} onChange={handleTabChange} sx={{ marginBottom: "20px" }}>
          <Tab label="Login" />
          <Tab label="Register" />
        </Tabs>

        {error && <Alert severity="error" sx={{ marginBottom: "20px" }}>{error}</Alert>}
        {successMessage && <Alert severity="success" sx={{ marginBottom: "20px" }}>{successMessage}</Alert>}

        {/* Login Tab */}
        {tabValue === 0 && (
          <form onSubmit={handleLogin}>
            <TextField
              fullWidth
              margin="normal"
              label="Login Name"
              name="login_name"
              value={loginForm.login_name}
              onChange={handleLoginChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Password"
              name="password"
              type="password"
              value={loginForm.password}
              onChange={handleLoginChange}
              disabled={loading}
            />
            <Button
              fullWidth
              variant="contained"
              color="primary"
              type="submit"
              sx={{ marginTop: "20px" }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Login"}
            </Button>
          </form>
        )}

        {/* Register Tab */}
        {tabValue === 1 && (
          <form onSubmit={handleRegister}>
            <TextField
              fullWidth
              margin="normal"
              label="Login Name"
              name="login_name"
              value={registerForm.login_name}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="First Name"
              name="first_name"
              value={registerForm.first_name}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Last Name"
              name="last_name"
              value={registerForm.last_name}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Location"
              name="location"
              value={registerForm.location}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Occupation"
              name="occupation"
              value={registerForm.occupation}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Description"
              name="description"
              multiline
              rows={3}
              value={registerForm.description}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Password"
              name="password"
              type="password"
              value={registerForm.password}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <TextField
              fullWidth
              margin="normal"
              label="Confirm Password"
              name="password_confirm"
              type="password"
              value={registerForm.password_confirm}
              onChange={handleRegisterChange}
              disabled={loading}
            />
            <Button
              fullWidth
              variant="contained"
              color="primary"
              type="submit"
              sx={{ marginTop: "20px" }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} /> : "Register Me"}
            </Button>
          </form>
        )}
      </Paper>
    </Box>
  );
}

export default LoginRegister;
