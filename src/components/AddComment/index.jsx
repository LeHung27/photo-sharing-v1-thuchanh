import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

/**
 * AddComment component - Dialog to add a comment to a photo
 */
function AddComment({ open, photoId, onClose, onCommentAdded }) {
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleCommentChange = (e) => {
    setComment(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!comment.trim()) {
      setError("Comment cannot be empty");
      return;
    }

    try {
      setLoading(true);
      const response = await fetch(`http://localhost:5000/commentsOfPhoto/photo/${photoId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ comment }),
        credentials: "include",
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to add comment");
      }

      const newComment = await response.json();
      setComment("");
      onCommentAdded(newComment);
      onClose();
    } catch (err) {
      setError(err.message || "Failed to add comment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add a Comment</DialogTitle>
      <DialogContent>
        {error && <Alert severity="error" sx={{ marginBottom: "20px" }}>{error}</Alert>}
        <TextField
          autoFocus
          margin="dense"
          label="Your comment"
          type="text"
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          value={comment}
          onChange={handleCommentChange}
          disabled={loading}
          placeholder="Write your comment here..."
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          color="primary"
          disabled={loading || !comment.trim()}
        >
          {loading ? <CircularProgress size={24} /> : "Post Comment"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddComment;
