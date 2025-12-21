import React, { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import fetchModel from "../../lib/fetchModelData";
import AddPhoto from "../AddPhoto";

import "./styles.css";

/**
 * Define TopBar, a React component showing app context.
 * Left: App name and login status
 * Right: Context info (what's being displayed)
 */
function TopBar({ currentUser, onLogout, onPhotoAdded }) {
  const location = useLocation();
  const { userId } = useParams();
  const navigate = useNavigate();
  const [contextText, setContextText] = useState("");
  const [openAddPhoto, setOpenAddPhoto] = useState(false);

  // Update context text based on current route
  useEffect(() => {
    async function updateContext() {
      const pathname = location.pathname;

      if (pathname.includes("/users/") && userId) {
        // User detail view
        try {
          const user = await fetchModel(`/api/user/${userId}`);
          const displayName = `${user.first_name || ""} ${user.last_name || ""}`.trim();
          setContextText(displayName);
        } catch (err) {
          setContextText("User Detail");
        }
      } else if (pathname.includes("/photos/") && userId) {
        // Photos view
        try {
          const user = await fetchModel(`/api/user/${userId}`);
          const displayName = `${user.first_name || ""} ${user.last_name || ""}`.trim();
          setContextText(`Photos of ${displayName}`);
        } catch (err) {
          setContextText("User Photos");
        }
      } else if (pathname.includes("/users")) {
        // User list view
        setContextText("All Users");
      } else {
        setContextText("");
      }
    }

    if (currentUser) {
      updateContext();
    }
  }, [location, userId, currentUser]);

  const handleLogout = async () => {
    try {
      await fetch("http://localhost:5000/admin/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });
      onLogout();
      navigate("/");
    } catch (err) {
      console.error("Logout failed:", err);
      onLogout();
    }
  };

  return (
    <AppBar className="topbar-appBar" position="absolute">
      <Toolbar>
        <Box sx={{ display: "flex", justifyContent: "space-between", width: "100%", alignItems: "center" }}>
          <Box>
            <Typography variant="h6" color="inherit" sx={{ marginRight: "20px" }}>
              Photo Sharing
            </Typography>
            {currentUser ? (
              <Typography variant="body2" color="inherit" sx={{ display: "inline" }}>
                Hi {currentUser.first_name}
              </Typography>
            ) : (
              <Typography variant="body2" color="inherit" sx={{ display: "inline" }}>
                Please Login
              </Typography>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <Typography variant="h6" color="inherit">
              {contextText}
            </Typography>
            {currentUser && (
              <>
                <Button color="inherit" onClick={() => setOpenAddPhoto(true)}>
                  Add Photo
                </Button>
                <Button color="inherit" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            )}
          </Box>
        </Box>
      </Toolbar>

      {/* Add Photo Dialog */}
      <AddPhoto
        open={openAddPhoto}
        onClose={() => setOpenAddPhoto(false)}
        onPhotoAdded={onPhotoAdded}
      />
    </AppBar>
  );
}

export default TopBar;
