import React from "react";
import {
  Paper,
  Stack,
  Box,
  Typography,
  Checkbox,
  IconButton,
  Chip,
  Tooltip,
} from "@mui/material";

import {
  CheckCircleRounded as CheckedIcon,
  RadioButtonUncheckedRounded as UncheckedIcon,
  DeleteOutlineRounded as DeleteIcon,
  CalendarMonthRounded as DateIcon,
  GroupsRounded as MeetingIcon,
  FlagRounded as PriorityIcon,
} from "@mui/icons-material";

function Todoitem({ items, todos, setTodos }) {
  const item = items || {};

  // If no item data was passed, do not render an empty card
  if (!item || !item.name) {
    return null;
  }

  // Toggle task done/undone status
  const handleToggle = () => {
    if (!setTodos || !todos) return;
    const newArray = todos.map((todo) => {
      // Match by unique ID if present, otherwise fall back to name
      const isMatch = item._id ? todo._id === item._id : todo.name === item.name;
      return isMatch ? { ...todo, done: !todo.done } : todo;
    });
    setTodos(newArray);
  };

  // Delete task
  const handleDelete = (e) => {
    e.stopPropagation();
    if (!setTodos || !todos) return;
    setTodos(
      todos.filter((todo) => (item._id ? todo._id !== item._id : todo !== item))
    );
  };

  // Priority color & badge helper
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

  // Due Date formatter
  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return null;
    return d.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  const priority = getPriorityProps(item.priority);
  const formattedDate = formatDueDate(item.dueDate);

  // Formatted string for meeting members (fixes the [object Object] bug)
  const meetingMembersText =
    item.isMeeting && Array.isArray(item.meetingMembers) && item.meetingMembers.length > 0
      ? item.meetingMembers
          .map((m) => (typeof m === "object" ? m.name || m.email : m))
          .filter(Boolean)
          .join(", ")
      : null;

  return (
    <Paper
      elevation={0}
      onClick={handleToggle}
      sx={{
        width: "100%",
        p: { xs: 1.8, sm: 2.2 },
        borderRadius: "16px",
        background: item.done ? "rgba(10, 15, 30, 0.45)" : "rgba(15, 23, 42, 0.75)",
        backdropFilter: "blur(14px)",
        border: `1px solid ${
          item.done ? "rgba(255, 255, 255, 0.04)" : "rgba(255, 255, 255, 0.08)"
        }`,
        transition: "all 0.25s cubic-bezier(.2,.8,.2,1)",
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
        "&:hover": {
          transform: "translateY(-2px)",
          borderColor: item.done ? "rgba(255, 255, 255, 0.12)" : "rgba(34, 211, 238, 0.4)",
          boxShadow: "0 12px 25px -8px rgba(0, 0, 0, 0.5)",
          "& .delete-btn": { opacity: 1 },
        },
      }}
    >
      <Stack direction="row" alignItems="flex-start" spacing={1.5}>
        {/* Completion Checkbox */}
        <Checkbox
          checked={Boolean(item.done)}
          onChange={handleToggle}
          icon={<UncheckedIcon sx={{ color: "#64748b" }} />}
          checkedIcon={<CheckedIcon sx={{ color: "#10b981" }} />}
          sx={{ p: 0.5, mt: -0.2 }}
        />

        {/* Task Title & Metadata */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "0.95rem", sm: "1rem" },
              color: item.done ? "#64748b" : "#ffffff",
              textDecoration: item.done ? "line-through" : "none",
              wordBreak: "break-word",
              lineHeight: 1.35,
              transition: "color 0.2s ease",
            }}
          >
            {item.name}
          </Typography>

          {/* Description if present */}
          {item.description && (
            <Typography
              variant="body2"
              sx={{
                color: item.done ? "#475569" : "#94a3b8",
                fontSize: "0.82rem",
                mt: 0.4,
                lineHeight: 1.45,
                textDecoration: item.done ? "line-through" : "none",
              }}
            >
              {item.description}
            </Typography>
          )}

          {/* Metadata Badges */}
          <Stack
            direction="row"
            spacing={1}
            alignItems="center"
            flexWrap="wrap"
            gap={0.8}
            mt={1.2}
          >
            {/* Category Pill */}
            {item.category && (
              <Chip
                label={item.category}
                size="small"
                sx={{
                  height: "22px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  borderRadius: "6px",
                  color: "#cbd5e1",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              />
            )}

            {/* Priority Pill */}
            {item.priority !== undefined && (
              <Chip
                icon={<PriorityIcon style={{ color: priority.color, fontSize: "0.8rem" }} />}
                label={priority.label}
                size="small"
                sx={{
                  height: "22px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  borderRadius: "6px",
                  color: priority.color,
                  background: priority.bg,
                  border: `1px solid ${priority.color}33`,
                }}
              />
            )}

            {/* Due Date Pill */}
            {formattedDate && (
              <Chip
                icon={<DateIcon sx={{ fontSize: "0.8rem !important", color: "#38bdf8" }} />}
                label={formattedDate}
                size="small"
                sx={{
                  height: "22px",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  borderRadius: "6px",
                  color: "#38bdf8",
                  background: "rgba(56, 189, 248, 0.08)",
                  border: "1px solid rgba(56, 189, 248, 0.2)",
                }}
              />
            )}

            {/* Meeting Attendees Pill with Tooltip */}
            {meetingMembersText && (
              <Tooltip title={`With: ${meetingMembersText}`} arrow>
                <Chip
                  icon={<MeetingIcon sx={{ fontSize: "0.8rem !important", color: "#c084fc" }} />}
                  label={`Meeting (${item.meetingMembers.length})`}
                  size="small"
                  sx={{
                    height: "22px",
                    fontSize: "0.7rem",
                    fontWeight: 700,
                    borderRadius: "6px",
                    color: "#c084fc",
                    background: "rgba(192, 132, 252, 0.1)",
                    border: "1px solid rgba(192, 132, 252, 0.25)",
                  }}
                />
              </Tooltip>
            )}
          </Stack>
        </Box>

        {/* Delete Action Button */}
        <Tooltip title="Delete Task" arrow>
          <IconButton
            className="delete-btn"
            size="small"
            onClick={handleDelete}
            sx={{
              color: "#64748b",
              transition: "all 0.2s ease",
              "&:hover": {
                color: "#ef4444",
                background: "rgba(239, 68, 68, 0.12)",
              },
            }}
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Tooltip>
      </Stack>
    </Paper>
  );
}

export default Todoitem;