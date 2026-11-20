import React, { useState, useContext, useMemo } from "react";
import { TodoContext } from "./TodoProvider";
import {
  Box,
  Paper,
  Stack,
  Typography,
  Checkbox,
  IconButton,
  Chip,
  Button,
  Tabs,
  Tab,
  Tooltip,
  Avatar,
  AvatarGroup,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  CircularProgress,
  Alert,
} from "@mui/material";

import {
  CheckCircleRounded as CheckedIcon,
  RadioButtonUncheckedRounded as UncheckedIcon,
  EditRounded as EditIcon,
  DeleteOutlineRounded as DeleteIcon,
  CalendarMonthRounded as DateIcon,
  AccessTimeRounded as TimeIcon,
  GroupsRounded as MeetingIcon,
  FlagRounded as PriorityIcon,
  AssignmentTurnedInRounded as TaskIcon,
  SentimentSatisfiedAltRounded as EmptyHappyIcon,
  WarningAmberRounded as OverdueIcon,
  ScheduleSendRounded as PendingIcon,
} from "@mui/icons-material";

function TodoList() {
  const { todos, loading, error, deleteTodo, selectTodo, updateTodo } =
    useContext(TodoContext);

  // Tabs: 'all' | 'todo' | 'done'
  const [tabFilter, setTabFilter] = useState("all");

  // Custom Delete Modal State
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Filter tasks based on status
  const undoneTodos = useMemo(() => todos.filter((t) => !t.done), [todos]);
  const doneTodos = useMemo(() => todos.filter((t) => t.done), [todos]);

  const displayedTodos = useMemo(() => {
    if (tabFilter === "todo") return undoneTodos;
    if (tabFilter === "done") return doneTodos;
    return todos;
  }, [tabFilter, todos, undoneTodos, doneTodos]);

  // Completion calculation
  const completionPercentage = useMemo(() => {
    if (todos.length === 0) return 0;
    return Math.round((doneTodos.length / todos.length) * 100);
  }, [todos, doneTodos]);

  const handleToggleDone = async (todoId, currentDoneStatus, e) => {
    e.stopPropagation();
    try {
      await updateTodo(todoId, { done: !currentDoneStatus });
    } catch (err) {
      console.error("Failed to toggle task status:", err);
    }
  };

  const handleOpenDelete = (todoItem, e) => {
    e.stopPropagation();
    setItemToDelete(todoItem);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!itemToDelete) return;
    setIsDeleting(true);
    try {
      await deleteTodo(itemToDelete._id);
      setDeleteModalOpen(false);
      setItemToDelete(null);
    } catch (err) {
      console.error("Failed to delete task:", err);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEdit = (todoItem, e) => {
    e.stopPropagation();
    selectTodo(todoItem);
    // Smooth scroll to editor form if present
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Priority helper
  const getPriorityProps = (level) => {
    switch (Number(level)) {
      case 2:
        return { label: "High", color: "#ef4444", bg: "rgba(239, 68, 68, 0.12)" };
      case 1:
        return { label: "Medium", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.12)" };
      default:
        return { label: "Low", color: "#10b981", bg: "rgba(16, 185, 129, 0.12)" };
    }
  };

  // Date formatting helper
  const formatTaskDate = (dueDateString) => {
    if (!dueDateString) return null;
    const dateObj = new Date(dueDateString);
    if (isNaN(dateObj.getTime())) return null;

    const isOverdue = dateObj < new Date();
    const formatted = `${dateObj.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    })} • ${dateObj.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}`;

    return { formatted, isOverdue };
  };

  // Loading state
  if (loading && todos.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <Stack alignItems="center" spacing={2}>
          <CircularProgress sx={{ color: "#22d3ee" }} />
          <Typography sx={{ color: "#9aa4bf", fontSize: "0.9rem" }}>
            Loading your tasks…
          </Typography>
        </Stack>
      </Box>
    );
  }

  // Error state
  if (error && todos.length === 0) {
    return (
      <Alert
        severity="error"
        sx={{
          my: 4,
          borderRadius: "14px",
          background: "rgba(239, 68, 68, 0.15)",
          border: "1px solid rgba(239, 68, 68, 0.3)",
          color: "#fca5a5",
        }}
      >
        Error loading tasks: {error}
      </Alert>
    );
  }

  return (
    <Box sx={{ width: "100%", maxWidth: 880, mx: "auto", py: 2 }}>
      {/* Header and Productivity Summary */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          borderRadius: "24px",
          background: "rgba(10, 15, 30, 0.75)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.5)",
          mb: 3,
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
          mb={2.5}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 900,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                display: "flex",
                alignItems: "center",
                gap: 1.2,
              }}
            >
              <TaskIcon sx={{ color: "#22d3ee" }} /> Task Workspace
            </Typography>
            <Typography sx={{ color: "#9aa4bf", fontSize: "0.85rem", mt: 0.3 }}>
              {doneTodos.length} of {todos.length} tasks completed ({completionPercentage}%)
            </Typography>
          </Box>

          {/* Quick Counter Chips */}
          <Stack direction="row" spacing={1}>
            <Chip
              label={`${undoneTodos.length} Pending`}
              size="small"
              sx={{
                fontWeight: 700,
                fontSize: "0.78rem",
                color: "#f59e0b",
                background: "rgba(245, 158, 11, 0.1)",
                border: "1px solid rgba(245, 158, 11, 0.25)",
              }}
            />
            <Chip
              label={`${doneTodos.length} Done`}
              size="small"
              sx={{
                fontWeight: 700,
                fontSize: "0.78rem",
                color: "#10b981",
                background: "rgba(16, 185, 129, 0.1)",
                border: "1px solid rgba(16, 185, 129, 0.25)",
              }}
            />
          </Stack>
        </Stack>

        {/* Progress Bar */}
        <Box sx={{ width: "100%", position: "relative" }}>
          <LinearProgress
            variant="determinate"
            value={completionPercentage}
            sx={{
              height: 8,
              borderRadius: "100px",
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              "& .MuiLinearProgress-bar": {
                borderRadius: "100px",
                background: "linear-gradient(90deg, #6366f1 0%, #22d3ee 100%)",
              },
            }}
          />
        </Box>

        {/* Filter Tabs */}
        <Tabs
          value={tabFilter}
          onChange={(_, val) => setTabFilter(val)}
          sx={{
            mt: 2.5,
            minHeight: "42px",
            "& .MuiTabs-indicator": {
              backgroundColor: "#22d3ee",
              height: "3px",
              borderRadius: "3px",
            },
          }}
        >
          <Tab
            value="all"
            label={`All Tasks (${todos.length})`}
            sx={tabStyle}
          />
          <Tab
            value="todo"
            label={`To Do (${undoneTodos.length})`}
            sx={tabStyle}
          />
          <Tab
            value="done"
            label={`Completed (${doneTodos.length})`}
            sx={tabStyle}
          />
        </Tabs>
      </Paper>

      {/* Task List Feed */}
      {displayedTodos.length === 0 ? (
        /* Empty State */
        <Paper
          elevation={0}
          sx={{
            py: 8,
            px: 3,
            textAlign: "center",
            borderRadius: "24px",
            background: "rgba(10, 15, 30, 0.4)",
            border: "1px dashed rgba(255, 255, 255, 0.12)",
          }}
        >
          <EmptyHappyIcon sx={{ fontSize: "3.5rem", color: "#64748b", mb: 1.5 }} />
          <Typography variant="h6" sx={{ color: "#ffffff", fontWeight: 800 }}>
            {tabFilter === "done"
              ? "No completed tasks yet"
              : tabFilter === "todo"
              ? "All caught up! Zero pending tasks"
              : "No tasks found"}
          </Typography>
          <Typography sx={{ color: "#9aa4bf", fontSize: "0.88rem", mt: 0.5, maxWidth: 360, mx: "auto" }}>
            {tabFilter === "done"
              ? "Check off tasks from your list to see your accomplishments here."
              : "Add your milestones using the task creator above."}
          </Typography>
        </Paper>
      ) : (
        <Stack spacing={1.5}>
          {displayedTodos.map((todoItem) => {
            const priority = getPriorityProps(todoItem.priority);
            const dateInfo = formatTaskDate(todoItem.dueDate);
            const isTaskOverdue = !todoItem.done && dateInfo?.isOverdue;

            return (
              <Paper
                key={todoItem._id}
                elevation={0}
                onClick={() => selectTodo(todoItem)}
                sx={{
                  p: { xs: 2, sm: 2.2 },
                  borderRadius: "18px",
                  background: todoItem.done
                    ? "rgba(10, 15, 30, 0.45)"
                    : "rgba(15, 23, 42, 0.75)",
                  backdropFilter: "blur(14px)",
                  border: `1px solid ${
                    todoItem.done
                      ? "rgba(255, 255, 255, 0.04)"
                      : isTaskOverdue
                      ? "rgba(239, 68, 68, 0.3)"
                      : "rgba(255, 255, 255, 0.08)"
                  }`,
                  transition: "all 0.2s cubic-bezier(.2,.8,.2,1)",
                  cursor: "pointer",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    borderColor: todoItem.done
                      ? "rgba(255, 255, 255, 0.15)"
                      : "rgba(34, 211, 238, 0.4)",
                    boxShadow: "0 12px 25px -8px rgba(0, 0, 0, 0.5)",
                  },
                }}
              >
                <Stack direction="row" alignItems="flex-start" spacing={1.5}>
                  {/* Status Checkbox */}
                  <Checkbox
                    checked={Boolean(todoItem.done)}
                    onChange={(e) => handleToggleDone(todoItem._id, todoItem.done, e)}
                    icon={<UncheckedIcon sx={{ color: "#64748b" }} />}
                    checkedIcon={<CheckedIcon sx={{ color: "#10b981" }} />}
                    sx={{ p: 0.5, mt: 0.2 }}
                  />

                  {/* Task Content */}
                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 700,
                        color: todoItem.done ? "#64748b" : "#ffffff",
                        textDecoration: todoItem.done ? "line-through" : "none",
                        lineHeight: 1.35,
                        wordBreak: "break-word",
                      }}
                    >
                      {todoItem.name}
                    </Typography>

                    {todoItem.description && (
                      <Typography
                        variant="body2"
                        sx={{
                          color: todoItem.done ? "#475569" : "#94a3b8",
                          mt: 0.5,
                          fontSize: "0.85rem",
                          lineHeight: 1.5,
                          textDecoration: todoItem.done ? "line-through" : "none",
                        }}
                      >
                        {todoItem.description}
                      </Typography>
                    )}

                    {/* Metadata Badges */}
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      flexWrap="wrap"
                      gap={1}
                      mt={1.5}
                    >
                      {/* Category Pill */}
                      <Chip
                        label={todoItem.category || "General"}
                        size="small"
                        sx={{
                          height: "24px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          borderRadius: "8px",
                          color: "#cbd5e1",
                          background: "rgba(255, 255, 255, 0.05)",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                        }}
                      />

                      {/* Priority Pill */}
                      <Chip
                        icon={<PriorityIcon style={{ color: priority.color, fontSize: "0.85rem" }} />}
                        label={priority.label}
                        size="small"
                        sx={{
                          height: "24px",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          borderRadius: "8px",
                          color: priority.color,
                          background: priority.bg,
                          border: `1px solid ${priority.color}33`,
                        }}
                      />

                      {/* Due Date & Time */}
                      {dateInfo && (
                        <Chip
                          icon={
                            isTaskOverdue ? (
                              <OverdueIcon sx={{ fontSize: "0.85rem !important", color: "#f87171" }} />
                            ) : (
                              <DateIcon sx={{ fontSize: "0.85rem !important", color: "#38bdf8" }} />
                            )
                          }
                          label={
                            isTaskOverdue
                              ? `Overdue: ${dateInfo.formatted}`
                              : `Due: ${dateInfo.formatted}`
                          }
                          size="small"
                          sx={{
                            height: "24px",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            borderRadius: "8px",
                            color: isTaskOverdue ? "#f87171" : "#38bdf8",
                            background: isTaskOverdue
                              ? "rgba(239, 68, 68, 0.1)"
                              : "rgba(56, 189, 248, 0.08)",
                            border: `1px solid ${
                              isTaskOverdue ? "rgba(239, 68, 68, 0.25)" : "rgba(56, 189, 248, 0.2)"
                            }`,
                          }}
                        />
                      )}

                      {/* Team Meeting Pill & Member Avatars */}
                      {todoItem.isMeeting && (
                        <Tooltip
                          title={
                            todoItem.meetingMembers?.length > 0
                              ? todoItem.meetingMembers.map((m) => `${m.name} (${m.email})`).join(", ")
                              : "Team Meeting"
                          }
                          arrow
                        >
                          <Chip
                            icon={<MeetingIcon sx={{ fontSize: "0.85rem !important", color: "#c084fc" }} />}
                            label={
                              todoItem.meetingMembers?.length > 0
                                ? `Meeting (${todoItem.meetingMembers.length})`
                                : "Team Meeting"
                            }
                            size="small"
                            sx={{
                              height: "24px",
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              borderRadius: "8px",
                              color: "#c084fc",
                              background: "rgba(192, 132, 252, 0.1)",
                              border: "1px solid rgba(192, 132, 252, 0.25)",
                            }}
                          />
                        </Tooltip>
                      )}
                    </Stack>
                  </Box>

                  {/* Actions Column */}
                  <Stack direction="row" spacing={0.5} alignItems="center">
                    <Tooltip title="Edit Task" arrow>
                      <IconButton
                        size="small"
                        onClick={(e) => handleEdit(todoItem, e)}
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
                        onClick={(e) => handleOpenDelete(todoItem, e)}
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
              </Paper>
            );
          })}
        </Stack>
      )}

      {/* Confirmation Dialog for Delete */}
      <Dialog
        open={deleteModalOpen}
        onClose={() => !isDeleting && setDeleteModalOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: "20px",
            background: "rgba(10, 15, 30, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            color: "#ffffff",
            p: 1.5,
            maxWidth: 420,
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
              "{itemToDelete?.name}"
            </Box>
            ? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setDeleteModalOpen(false)}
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
            {isDeleting ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Delete Task"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// Styling for filter tabs
const tabStyle = {
  textTransform: "none",
  color: "#9aa4bf",
  fontWeight: 700,
  fontSize: "0.85rem",
  minHeight: "42px",
  py: 1,
  "&.Mui-selected": {
    color: "#22d3ee",
  },
};

export default TodoList;