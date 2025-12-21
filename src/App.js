import './App.css';

import React, { useState, useEffect } from "react";
import { Grid, Paper } from "@mui/material";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

import TopBar from "./components/TopBar";
import LoginRegister from "./components/LoginRegister";
import UserDetail from "./components/UserDetail";
import UserList from "./components/UserList";
import UserPhotos from "./components/UserPhotos";

const App = (props) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in on app load
  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/user/list", {
          credentials: "include",
        });
        if (response.ok) {
          // User is logged in (we know because request succeeded)
          // For now, we'll set a basic user state
          setCurrentUser({ first_name: "User" });
        }
      } catch (err) {
        console.error("Failed to check login status");
      } finally {
        setLoading(false);
      }
    };

    checkLoginStatus();
  }, []);

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handlePhotoAdded = (newPhoto) => {
    // Photo uploaded successfully - no specific action needed
    // User will navigate to their photos or refresh
    console.log("New photo added:", newPhoto);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  // If not logged in, show LoginRegister
  if (!currentUser) {
    return (
      <Router>
        <TopBar currentUser={currentUser} onLogout={handleLogout} onPhotoAdded={handlePhotoAdded} />
        <LoginRegister onLoginSuccess={handleLoginSuccess} />
      </Router>
    );
  }

  // If logged in, show main app
  return (
    <Router>
      <div>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TopBar currentUser={currentUser} onLogout={handleLogout} onPhotoAdded={handlePhotoAdded} />
          </Grid>
          <div className="main-topbar-buffer" />
          <Grid item sm={3}>
            <Paper className="main-grid-item">
              <UserList />
            </Paper>
          </Grid>
          <Grid item sm={9}>
            <Paper className="main-grid-item">
              <Routes>
                <Route
                  path="/users/:userId"
                  element={<UserDetail />}
                />
                <Route
                  path="/photos/:userId"
                  element={<UserPhotos />}
                />
                <Route path="/users" element={<UserList />} />
                <Route path="/" element={<Navigate to="/users" replace />} />
              </Routes>
            </Paper>
          </Grid>
        </Grid>
      </div>
    </Router>
  );
}

export default App;
