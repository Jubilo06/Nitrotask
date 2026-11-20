import React, { useContext, useState, useEffect } from "react";
import { TodoContext } from "./TodoProvider";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Checkbox,
  IconButton,
  TextField,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

import {
  CheckCircleRounded as CheckedIcon,
  RadioButtonUncheckedRounded as UncheckedIcon,
  EditRounded as EditIcon,
  DeleteOutlineRounded as DeleteIcon,
  CheckRounded as SaveIcon,
  CloseRounded as CancelIcon,
} from "@mui/icons-material";

function TodoEdit({ todo: propTodo }) {
  const context = useContext(TodoContext) || {};
  const {
    updateTodo,
    deleteTodo,
    loadingTodos,
    error,
    fetchTodos,
    todo: contextTodo,
  } = context;

  // Use prop if passed down from a parent list, otherwise fall back to context todo
  const currentItem = propTodo || contextTodo;

  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(currentItem?.name || "");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Sync internal edit state when the active task updates
  useEffect(() => {
    if (currentItem?.name) {
      setEditedName(currentItem.name);
    }
  }, [currentItem?.name]);

  // Optional mount fetch if required by your context setup
  useEffect(() => {
    if (fetchTodos && !propTodo) {
      fetchTodos();
    }
  }, [fetchTodos, propTodo]);

  // Loading & Error Fallbacks
  if (loadingTodos && !currentItem) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, py: 2 }}>
        <CircularProgress size={20} sx={{ color: "#22d3ee" }} />
        <Typography sx={{ color: "#9aa4bf", fontSize: "0.88rem" }}>
          Loading task details…
        </Typography>
      </Box>
    );
  }

  if (error && !currentItem) {
    return (
      <Alert
        severity="error"
        sx={{
          borderRadius: "12px",
          background: "rgba(239, 68, 68, 0.15)",
          color: "#fca5a5",
          border: "1px solid rgba(239, 68, 68, 0.3)",
        }}
      >
        {error}
      </Alert>
    );
  }

  // If no task exists in context or props
  if (!currentItem) {
    return null;
  }

  const handleToggleDone = async (e) => {
    if (e) e.stopPropagation();
    if (!updateTodo) return;
    try {
      await updateTodo(currentItem._id, { done: !currentItem.done });
    } catch (err) {
      console.error("Failed to toggle task status:", err);
    }
  };

  const handleOpenDelete = (e) => {
    if (e) e.stopPropagation();
    setDeleteDialogOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTodo) return;
    setIsDeleting(true);
    try {
      await deleteTodo(currentItem._id);
      setDeleteDialogOpen(false);
    } catch (err) {
      console.error("Failed to delete task:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditSave = async (e) => {
    if (e) e.preventDefault();
    if (!editedName.trim() || !updateTodo) return;

    setIsSaving(true);
    try {
      await updateTodo(currentItem._id, { name: editedName.trim() });
      setIsEditing(false);
    } catch (err) {
      console.error("Failed to save edited task:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedName(currentItem.name || "");
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleEditSave(e);
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  return (
    <>
      <Paper
        elevation={0}
        component="li"
        sx={{
          listStyle: "none",
          width: "100%",
          p: { xs: 1.8, sm: 2 },
          borderRadius: "16px",
          background: currentItem.done
            ? "rgba(10, 15, 30, 0.4)"
            : "rgba(15, 23, 42, 0.75)",
          backdropFilter: "blur(14px)",
          border: `1px solid ${
            currentItem.done
              ? "rgba(255, 255, 255, 0.04)"
              : "rgba(255, 255, 255, 0.08)"
          }`,
          transition: "all 0.2s cubic-bezier(.2,.8,.2,1)",
          "&:hover": {
            borderColor: currentItem.done
              ? "rgba(255, 255, 255, 0.12)"
              : "rgba(34, 211, 238, 0.4)",
            transform: "translateY(-1px)",
            boxShadow: "0 10px 25px -8px rgba(0, 0, 0, 0.5)",
          },
        }}
      >
        {isEditing ? (
          /* ================= INLINE EDIT MODE ================= */
          <Stack
            direction="row"
            spacing={1.2}
            alignItems="center"
            component="form"
            onSubmit={handleEditSave}
          >
            <TextField
              autoFocus
              fullWidth
              size="small"
              value={editedName}
              onChange={(e) => setEditedName(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isSaving}
              placeholder="Task name cannot be empty..."
              sx={{
                "& .MuiOutlinedInput-root": {
                  color: "#ffffff",
                  fontSize: "0.95rem",
                  borderRadius: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid #22d3ee",
                  boxShadow: "0 0 12px -2px rgba(34, 211, 238, 0.3)",
                  "& fieldset": { border: "none" },
                },
              }}
            />

            <Tooltip title="Save (Enter)" arrow>
              <IconButton
                type="submit"
                disabled={isSaving || !editedName.trim()}
                size="small"
                sx={{
                  color: "#22d3ee",
                  background: "rgba(34, 211, 238, 0.12)",
                  border: "1px solid rgba(34, 211, 238, 0.3)",
                  p: 1,
                  "&:hover": {
                    background: "rgba(34, 211, 238, 0.25)",
                  },
                }}
              >
                {isSaving ? <CircularProgress size={18} sx={{ color: "#22d3ee" }} /> : <SaveIcon fontSize="small" />}
              </IconButton>
            </Tooltip>

            <Tooltip title="Cancel (Esc)" arrow>
              <IconButton
                onClick={handleCancelEdit}
                disabled={isSaving}
                size="small"
                sx={{
                  color: "#94a3b8",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  p: 1,
                  "&:hover": {
                    color: "#ffffff",
                    background: "rgba(255, 255, 255, 0.1)",
                  },
                }}
              >
                <CancelIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
        ) : (
          /* ================= NORMAL DISPLAY MODE ================= */
          <Stack direction="row" alignItems="center" spacing={1.5} justifyContent="space-between">
            <Stack direction="row" alignItems="center" spacing={1.5} sx={{ flex: 1, minWidth: 0 }}>
              <Checkbox
                checked={Boolean(currentItem.done)}
                onChange={handleToggleDone}
                icon={<UncheckedIcon sx={{ color: "#64748b" }} />}
                checkedIcon={<CheckedIcon sx={{ color: "#10b981" }} />}
                sx={{ p: 0.5 }}
              />

              <Typography
                variant="body1"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: "0.92rem", sm: "0.98rem" },
                  color: currentItem.done ? "#64748b" : "#ffffff",
                  textDecoration: currentItem.done ? "line-through" : "none",
                  wordBreak: "break-word",
                  lineHeight: 1.4,
                  transition: "color 0.2s ease",
                }}
              >
                {currentItem.name}
              </Typography>
            </Stack>

            {/* Actions */}
            <Stack direction="row" spacing={0.5} alignItems="center">
              <Tooltip title="Edit Task Name" arrow>
                <IconButton
                  size="small"
                  onClick={() => setIsEditing(true)}
                  sx={{
                    color: "#94a3b8",
                    "&:hover": {
                      color: "#22d3ee",
                      background: "rgba(34, 211, 238, 0.1)",
                    },
                  }}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>

              <Tooltip title="Delete Task" arrow>
                <IconButton
                  size="small"
                  onClick={handleOpenDelete}
                  sx={{
                    color: "#94a3b8",
                    "&:hover": {
                      color: "#ef4444",
                      background: "rgba(239, 68, 68, 0.1)",
                    },
                  }}
                >
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        )}
      </Paper>

      {/* ================= DELETE CONFIRMATION DIALOG ================= */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => !isDeleting && setDeleteDialogOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: "20px",
            background: "rgba(10, 15, 30, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            color: "#ffffff",
            p: 1.5,
            maxWidth: 400,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, fontSize: "1.2rem" }}>
          Delete Task?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "#9aa4bf", fontSize: "0.92rem" }}>
            Are you sure you want to permanently delete{" "}
            <Box component="span" sx={{ color: "#ffffff", fontWeight: 700 }}>
              "{currentItem.name}"
            </Box>
            ?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={isDeleting}
            sx={{
              textTransform: "none",
              color: "#9aa4bf",
              fontWeight: 600,
              borderRadius: "10px",
              "&:hover": { background: "rgba(255, 255, 255, 0.05)" },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            disabled={isDeleting}
            variant="contained"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)",
              boxShadow: "0 4px 15px rgba(239, 68, 68, 0.4)",
              "&:hover": {
                background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
              },
            }}
          >
            {isDeleting ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Delete"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default TodoEdit;