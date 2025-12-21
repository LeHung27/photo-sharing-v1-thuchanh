import React, { useState, useEffect } from "react";
import {
  Typography,
  Paper,
  Grid,
  CircularProgress,
  Box,
  Button,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserDetail, a React component of Project 4.
 * Displays detailed information about a specific user fetched from the backend.
 */
function UserDetail() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user details from backend when userId changes
  useEffect(() => {
    async function loadUserDetail() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchModel(`/api/user/${userId}`);
        setUser(data);
      } catch (err) {
        console.error("Failed to fetch user details:", err);
        setError(err.message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      loadUserDetail();
    }
  }, [userId]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={3}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography variant="body1" color="error">
        Error loading user details: {error}
      </Typography>
    );
  }

  if (!user) {
    return (
      <Typography variant="body1">
        User not found (ID: {userId})
      </Typography>
    );
  }

  const displayName = `${user.first_name || ""} ${user.last_name || ""}`.trim() || "Unknown User";

  return (
    <Paper style={{ padding: "20px" }}>
      <Typography variant="h5" gutterBottom>
        User Details
      </Typography>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Typography variant="subtitle2">Name:</Typography>
          <Typography variant="body1">
            {displayName}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle2">Location:</Typography>
          <Typography variant="body1">
            {user.location || "Not specified"}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle2">Occupation:</Typography>
          <Typography variant="body1">
            {user.occupation || "Not specified"}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle2">Description:</Typography>
          <Typography variant="body1">
            {user.description || "Not specified"}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle2">User ID:</Typography>
          <Typography variant="body2" style={{ wordBreak: "break-all" }}>
            {user._id}
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Button 
            variant="contained" 
            color="primary"
            onClick={() => navigate(`/photos/${userId}`)}
          >
            View Photos
          </Button>
        </Grid>
      </Grid>
    </Paper>
  );
}

export default UserDetail;
