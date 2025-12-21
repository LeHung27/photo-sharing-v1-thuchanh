import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  CircularProgress,
  Alert,
  Box,
} from "@mui/material";

/**
 * AddPhoto Component - Modal dialog for uploading new photos
 */
function AddPhoto({ open, onClose, onPhotoAdded }) {
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleFileSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Use file name as default, remove extension
      const nameWithoutExt = file.name.replace(/\.[^/.]+$/, "");
      setFileName(nameWithoutExt);
      setError(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setError("Please select a file");
      return;
    }

    if (!fileName.trim()) {
      setError("Please enter a file name");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("fileName", fileName);

      const response = await fetch("http://localhost:5000/api/photos/new", {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to upload photo");
      }

      const newPhoto = await response.json();
      setSuccess(true);
      setSelectedFile(null);
      setFileName("");

      // Call callback with new photo
      if (onPhotoAdded) {
        onPhotoAdded(newPhoto);
      }

      // Close dialog after brief delay
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1500);
    } catch (err) {
      console.error("Upload error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (!loading) {
      setSelectedFile(null);
      setFileName("");
      setError(null);
      setSuccess(false);
      onClose();
    }
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Upload New Photo</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" style={{ marginBottom: "16px" }}>
            {error}
          </Alert>
        )}
        {success && (
          <Alert severity="success" style={{ marginBottom: "16px" }}>
            Photo uploaded successfully!
          </Alert>
        )}

        <Box style={{ marginBottom: "16px", marginTop: "16px" }}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            style={{ display: "none" }}
            id="file-input"
          />
          <label htmlFor="file-input">
            <Button
              variant="contained"
              component="span"
              disabled={loading}
              fullWidth
            >
              Select File
            </Button>
          </label>
          {selectedFile && (
            <Box style={{ marginTop: "8px", color: "#666" }}>
              Selected: {selectedFile.name}
            </Box>
          )}
        </Box>

        <TextField
          fullWidth
          label="Photo Name"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          disabled={loading}
          margin="normal"
          placeholder="Enter photo name (without extension)"
          variant="outlined"
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          onClick={handleUpload}
          variant="contained"
          color="primary"
          disabled={loading || !selectedFile}
        >
          {loading ? <CircularProgress size={24} /> : "Upload"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddPhoto;
