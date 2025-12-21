import React, { useState, useEffect } from "react";
import {
  Typography,
  Paper,
  Grid,
  CircularProgress,
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
  Button,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";

import "./styles.css";
import fetchModel from "../../lib/fetchModelData";
import AddComment from "../AddComment";

/**
 * Define UserPhotos, a React component of Project 4.
 * Displays all photos of a user along with comments, fetched from the backend.
 */
function UserPhotos() {
  const { userId } = useParams();
  const navigate = useNavigate();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openCommentDialog, setOpenCommentDialog] = useState(false);
  const [selectedPhotoId, setSelectedPhotoId] = useState(null);

  // Fetch photos with comments for the user
  useEffect(() => {
    async function loadUserPhotos() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchModel(`/photosOfUser/${userId}`);
        setPhotos(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error("Failed to fetch user photos:", err);
        setError(err.message);
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    }

    if (userId) {
      loadUserPhotos();
    }
  }, [userId]);

  const handleAddComment = (photoId) => {
    setSelectedPhotoId(photoId);
    setOpenCommentDialog(true);
  };

  const handleCommentAdded = (newComment) => {
    // Update the photos list with the new comment
    const updatedPhotos = photos.map((photo) => {
      if (photo._id === selectedPhotoId) {
        return {
          ...photo,
          comments: [...(photo.comments || []), newComment],
        };
      }
      return photo;
    });
    setPhotos(updatedPhotos);
  };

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
        Error loading photos: {error}
      </Typography>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Photos ({photos.length} photos found)
      </Typography>

      {photos.length === 0 ? (
        <Typography variant="body2">No photos found for this user</Typography>
      ) : (
        photos.map((photo, idx) => (
          <Paper key={photo._id} style={{ marginBottom: "20px", padding: "15px" }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography variant="subtitle1">
                  Photo {idx + 1}: {photo.file_name}
                </Typography>
                <Typography variant="caption">
                  Posted: {new Date(photo.date_time).toLocaleString()}
                </Typography>
              </Grid>

              {/* Photo image */}
              <Grid item xs={12}>
                <Box
                  component="img"
                  src={`/images/${photo.file_name}`}
                  alt={photo.file_name}
                  style={{
                    maxWidth: "100%",
                    maxHeight: "400px",
                    borderRadius: "4px",
                  }}
                />
              </Grid>

              {/* Comments section */}
              <Grid item xs={12}>
                <Typography variant="subtitle2" gutterBottom>
                  Comments ({photo.comments?.length || 0})
                </Typography>
                {photo.comments && photo.comments.length > 0 ? (
                  <List style={{ backgroundColor: "#f5f5f5", borderRadius: "4px" }}>
                    {photo.comments.map((comment, cIdx) => (
                      <React.Fragment key={comment._id}>
                        <ListItem>
                          <ListItemText
                            primary={
                              <button
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigate(`/users/${comment.user._id}`);
                                }}
                                style={{ 
                                  textAlign: "left", 
                                  cursor: "pointer",
                                  background: "none",
                                  border: "none",
                                  color: "#1976d2",
                                  textDecoration: "underline",
                                  padding: 0,
                                  font: "inherit"
                                }}
                              >
                                {comment.user?.first_name} {comment.user?.last_name || "(Unknown)"}
                              </button>
                            }
                            secondary={
                              <>
                                <Typography component="span" variant="body2" color="textPrimary">
                                  {comment.comment}
                                </Typography>
                                <br />
                                <Typography component="span" variant="caption">
                                  {new Date(comment.date_time).toLocaleString()}
                                </Typography>
                              </>
                            }
                          />
                        </ListItem>
                        {cIdx < photo.comments.length - 1 && <Divider />}
                      </React.Fragment>
                    ))}
                  </List>
                ) : (
                  <Typography variant="body2">No comments yet</Typography>
                )}
              </Grid>

              {/* Add Comment Button */}
              <Grid item xs={12}>
                <Button
                  variant="contained"
                  color="primary"
                  size="small"
                  onClick={() => handleAddComment(photo._id)}
                >
                  Add Comment
                </Button>
              </Grid>
            </Grid>
          </Paper>
        ))
      )}

      {/* Add Comment Dialog */}
      <AddComment
        open={openCommentDialog}
        photoId={selectedPhotoId}
        onClose={() => setOpenCommentDialog(false)}
        onCommentAdded={handleCommentAdded}
      />
    </Box>
  );
}

export default UserPhotos;
