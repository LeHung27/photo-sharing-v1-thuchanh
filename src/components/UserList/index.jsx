import React, { useState, useEffect } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";

/**
 * Define UserList, a React component of Project 4.
 * Fetches user list from backend API and displays in a Material-UI List.
 */
function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  // Fetch user list from backend on component mount
  useEffect(() => {
    async function loadUserList() {
      try {
        setLoading(true);
        const data = await fetchModel("/api/user/list");
        setUsers(data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch user list:", err);
        setError(err.message);
        setUsers([]);
      } finally {
        setLoading(false);
      }
    }

    loadUserList();
  }, []);

  const handleUserClick = (userId) => {
    navigate(`/users/${userId}`);
  };

  const getDisplayName = (user) => {
    const firstName = user.first_name || "";
    const lastName = user.last_name || "";
    return `${firstName} ${lastName}`.trim() || `User ${user._id}`;
  };

  if (loading) {
    return (
      <div style={{ display: "flex", justifyContent: "center", padding: "20px" }}>
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <Typography variant="body1" color="error">
        Error loading users: {error}
      </Typography>
    );
  }

  return (
    <div>
      <Typography variant="body1">
        Users list ({users.length} users loaded from backend):
      </Typography>
      {users.length === 0 ? (
        <Typography variant="body2">No users found</Typography>
      ) : (
        <List component="nav">
          {users.map((item) => (
            <React.Fragment key={item._id}>
              <ListItem
                button
                onClick={() => handleUserClick(item._id)}
                style={{ cursor: "pointer" }}
              >
                <ListItemText
                  primary={getDisplayName(item)}
                  secondary={`ID: ${item._id}`}
                />
              </ListItem>
              <Divider />
            </React.Fragment>
          ))}
        </List>
      )}
    </div>
  );
}

export default UserList;
