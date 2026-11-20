import React, { useState, useContext, useEffect, useCallback } from "react";
import { TodoContext } from "./TodoProvider";
import {
  Box,
  Paper,
  Stack,
  Typography,
  TextField,
  Button,
  IconButton,
  Chip,
  Switch,
  FormControlLabel,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Alert,
  CircularProgress,
  Grid,
  Divider,
  Avatar,
  Tooltip,
} from "@mui/material";

import {
  AddTaskRounded as AddTaskIcon,
  EditCalendarRounded as EditIcon,
  CategoryRounded as CategoryIcon,
  ScheduleRounded as TimeIcon,
  CalendarMonthRounded as DateIcon,
  FlagRounded as PriorityIcon,
  GroupsRounded as MeetingIcon,
  PersonAddAlt1Rounded as AddMemberIcon,
  DeleteOutlineRounded as DeleteIcon,
  CheckCircleOutlineRounded as SuccessIcon,
  CloseRounded as CancelIcon,
  FormatAlignLeftRounded as DescriptionIcon,
  CheckCircleRounded as DoneIcon,
} from "@mui/icons-material";

function Form() {
  const {
    todos,
    setTodos,
    completedtodo,
    totaltodo,
    todo,
    setTodo,
    loading,
    addTodo,
    selectTodo,
    clearSelectedTodo,
    updateTodo,
    error,
    setError,
    currentTodo,
  } = useContext(TodoContext);

  const [newMemberName, setNewMemberName] = useState("");
  const [newMemberEmail, setNewMemberEmail] = useState("");
  const [newMemberPhone, setNewMemberPhone] = useState("");
  const [newMemberMethod, setNewMemberMethod] = useState("email");
  const [formLocalError, setFormLocalError] = useState("");
  const [formSuccessMessage, setFormSuccessMessage] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    done: false,
    category: "General",
    dueTime: "",
    dueDate: "",
    priority: 0,
    isMeeting: false,
    meetingMembers: [],
  });

  const resetForm = useCallback(() => {
    setFormData({
      name: "",
      description: "",
      done: false,
      category: "General",
      dueTime: "",
      dueDate: "",
      priority: 0,
      isMeeting: false,
      meetingMembers: [],
    });
    setFormLocalError("");
    setFormSuccessMessage("");
    clearSelectedTodo();
  }, [clearSelectedTodo]);

  useEffect(() => {
    if (currentTodo) {
      let formattedDueDate = "";
      let formattedDueTime = "";

      if (currentTodo.dueDate) {
        const dateObj = new Date(currentTodo.dueDate);
        if (dateObj instanceof Date && !isNaN(dateObj.getTime())) {
          const watDateOptions = {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            timeZone: "Africa/Lagos",
          };
          const watTimeOptions = {
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
            timeZone: "Africa/Lagos",
          };

          formattedDueDate = dateObj.toLocaleDateString("en-CA", watDateOptions);
          formattedDueTime = dateObj.toLocaleTimeString("en-GB", watTimeOptions);
        }
      }

      setFormData({
        name: currentTodo.name || "",
        description: currentTodo.description || "",
        done: currentTodo.done || false,
        category: currentTodo.category || "General",
        dueTime: formattedDueTime,
        dueDate: formattedDueDate,
        priority: currentTodo.priority ?? 0,
        isMeeting: currentTodo.isMeeting || false,
        meetingMembers: currentTodo.meetingMembers || [],
      });
    } else {
      resetForm();
    }
  }, [currentTodo, resetForm]);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "priority"
          ? Number(value)
          : value,
    }));
  }, []);

  const handlePrioritySelect = (priorityLevel) => {
    setFormData((prev) => ({ ...prev, priority: priorityLevel }));
  };

  const handleAddMember = () => {
    if (!newMemberEmail.trim()) {
      setFormLocalError("Please provide an email for the meeting member.");
      return;
    }
    if (!/\S+@\S+\.\S+/.test(newMemberEmail.trim())) {
      setFormLocalError("Please enter a valid email address.");
      return;
    }

    setFormLocalError("");
    const member = {
      name: newMemberName.trim() || newMemberEmail.trim().split("@")[0],
      email: newMemberEmail.trim(),
      phoneNumber: newMemberPhone.trim(),
      notificationMethod: newMemberMethod,
    };

    setFormData((prev) => ({
      ...prev,
      meetingMembers: [...prev.meetingMembers, member],
    }));

    setNewMemberName("");
    setNewMemberEmail("");
    setNewMemberPhone("");
    setNewMemberMethod("email");
  };

  const handleRemoveMember = useCallback((indexToRemove) => {
    setFormData((prev) => ({
      ...prev,
      meetingMembers: prev.meetingMembers.filter((_, idx) => idx !== indexToRemove),
    }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLocalError("");
    setFormSuccessMessage("");

    if (!formData.name.trim()) {
      setFormLocalError("Task name cannot be empty.");
      return;
    }

    if (formData.isMeeting && formData.meetingMembers.length === 0) {
      setFormLocalError("A meeting must have at least one team member.");
      return;
    }

    if (
      formData.isMeeting &&
      formData.meetingMembers.some((member) => !member.email.trim())
    ) {
      setFormLocalError("All meeting members must have a valid email address.");
      return;
    }

    let combinedDueDate = null;
    if (formData.dueDate && formData.dueTime) {
      const year = parseInt(formData.dueDate.substring(0, 4), 10);
      const month = parseInt(formData.dueDate.substring(5, 7), 10) - 1;
      const day = parseInt(formData.dueDate.substring(8, 10), 10);
      const hour = parseInt(formData.dueTime.substring(0, 2), 10);
      const minute = parseInt(formData.dueTime.substring(3, 5), 10);
      const watOffsetHours = 1; // Africa/Lagos is UTC+1

      combinedDueDate = new Date(
        Date.UTC(year, month, day, hour - watOffsetHours, minute)
      );
    } else if (formData.dueDate) {
      const year = parseInt(formData.dueDate.substring(0, 4), 10);
      const month = parseInt(formData.dueDate.substring(5, 7), 10) - 1;
      const day = parseInt(formData.dueDate.substring(8, 10), 10);
      const watOffsetHours = 1;

      combinedDueDate = new Date(
        Date.UTC(year, month, day, 0 - watOffsetHours, 0)
      );
    }

    const todoDataToSend = {
      ...formData,
      dueDate: combinedDueDate ? combinedDueDate.toISOString() : null,
      dueTime: undefined,
      priority: Number(formData.priority),
    };

    try {
      if (currentTodo) {
        await updateTodo(currentTodo._id, todoDataToSend);
        setFormSuccessMessage("Task updated successfully!");
      } else {
        await addTodo(todoDataToSend);
        setFormSuccessMessage("New task created successfully!");
      }

      setTimeout(() => {
        resetForm();
      }, 1200);
    } catch (err) {
      setFormLocalError(
        error || err.message || "Failed to save task/meeting. Please try again."
      );
    }
  };

  const priorityOptions = [
    { level: 0, label: "Low", color: "#10b981", bg: "rgba(16, 185, 129, 0.12)" },
    { level: 1, label: "Medium", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.12)" },
    { level: 2, label: "High", color: "#ef4444", bg: "rgba(239, 68, 68, 0.12)" },
  ];

  return (
    <Box sx={{ width: "100%", display: "flex", justifyContent: "center", py: 2 }}>
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 720,
          p: { xs: 2.5, sm: 4 },
          borderRadius: "24px",
          background: "rgba(10, 15, 30, 0.78)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.6)",
          position: "relative",
          overflow: "hidden",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: "15%",
            right: "15%",
            height: "2px",
            background: "linear-gradient(90deg, transparent, #6366f1, #22d3ee, transparent)",
          },
        }}
      >
        {/* Header Status & Title */}
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          mb={3}
          flexWrap="wrap"
          gap={1.5}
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
                fontSize: { xs: "1.25rem", sm: "1.5rem" },
              }}
            >
              {currentTodo ? <EditIcon sx={{ color: "#22d3ee" }} /> : <AddTaskIcon sx={{ color: "#818cf8" }} />}
              {currentTodo ? "Edit Task" : "Add New Task"}
            </Typography>
            <Typography sx={{ color: "#9aa4bf", fontSize: "0.86rem", mt: 0.3 }}>
              {currentTodo ? "Update your task details and team schedule." : "Capture, schedule, and assign your next milestone."}
            </Typography>
          </Box>

          <Chip
            label={currentTodo ? "Editing Mode" : "New Entry"}
            size="small"
            sx={{
              fontWeight: 700,
              fontSize: "0.75rem",
              background: currentTodo ? "rgba(34, 211, 238, 0.12)" : "rgba(99, 102, 241, 0.12)",
              color: currentTodo ? "#22d3ee" : "#818cf8",
              border: `1px solid ${currentTodo ? "rgba(34, 211, 238, 0.3)" : "rgba(99, 102, 241, 0.3)"}`,
              borderRadius: "100px",
              px: 0.5,
            }}
          />
        </Stack>

        {/* Global or Local Error Alert */}
        {(formLocalError || error) && (
          <Alert
            severity="error"
            variant="filled"
            sx={{
              mb: 3,
              borderRadius: "12px",
              fontSize: "0.85rem",
              background: "rgba(239, 68, 68, 0.18)",
              border: "1px solid rgba(239, 68, 68, 0.35)",
              color: "#fca5a5",
              "& .MuiAlert-icon": { color: "#f87171" },
            }}
          >
            {formLocalError || `Context Error: ${error}`}
          </Alert>
        )}

        {/* Success Alert */}
        {formSuccessMessage && (
          <Alert
            icon={<SuccessIcon fontSize="inherit" />}
            severity="success"
            variant="filled"
            sx={{
              mb: 3,
              borderRadius: "12px",
              fontSize: "0.85rem",
              background: "rgba(34, 197, 94, 0.18)",
              border: "1px solid rgba(34, 197, 94, 0.35)",
              color: "#86efac",
              "& .MuiAlert-icon": { color: "#4ade80" },
            }}
          >
            {formSuccessMessage}
          </Alert>
        )}

        {/* Main Form */}
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>
            {/* Task Name Field */}
            <Box>
              <Typography sx={fieldLabelStyle}>Task Title *</Typography>
              <TextField
                fullWidth
                name="name"
                required
                disabled={loading}
                placeholder="e.g. Design NitroTask Dashboard Wireframes"
                value={formData.name}
                onChange={handleChange}
                sx={inputStyles}
              />
            </Box>

            {/* Description Field */}
            <Box>
              <Typography sx={fieldLabelStyle}>Description (Optional)</Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                name="description"
                disabled={loading}
                placeholder="Add goals, reference links, or notes..."
                value={formData.description}
                onChange={handleChange}
                sx={inputStyles}
              />
            </Box>

            {/* Category & Priority Row */}
            <Grid container spacing={2}>
              {/* Category Dropdown */}
              <Grid item xs={12} sm={6}>
                <Typography sx={fieldLabelStyle}>Category</Typography>
                <FormControl fullWidth sx={inputStyles}>
                  <Select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    disabled={loading}
                    displayEmpty
                    MenuProps={{
                      PaperProps: {
                        sx: {
                          background: "#0c1322",
                          border: "1px solid rgba(255, 255, 255, 0.1)",
                          color: "#ffffff",
                          borderRadius: "12px",
                          boxShadow: "0 15px 30px rgba(0,0,0,0.5)",
                          "& .MuiMenuItem-root": {
                            fontSize: "0.9rem",
                            "&:hover": { background: "rgba(255, 255, 255, 0.08)" },
                            "&.Mui-selected": {
                              background: "rgba(99, 102, 241, 0.25)",
                              color: "#22d3ee",
                            },
                          },
                        },
                      },
                    }}
                  >
                    <MenuItem value="General">📌 General</MenuItem>
                    <MenuItem value="Work">💼 Work</MenuItem>
                    <MenuItem value="Personal">👤 Personal</MenuItem>
                    <MenuItem value="Shopping">🛒 Shopping</MenuItem>
                    <MenuItem value="Health">❤️ Health</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              {/* Priority Chips */}
              <Grid item xs={12} sm={6}>
                <Typography sx={fieldLabelStyle}>Priority Level</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 0.5 }}>
                  {priorityOptions.map((opt) => {
                    const isSelected = Number(formData.priority) === opt.level;
                    return (
                      <Chip
                        key={opt.level}
                        icon={<PriorityIcon style={{ color: opt.color, fontSize: "1rem" }} />}
                        label={opt.label}
                        onClick={() => handlePrioritySelect(opt.level)}
                        sx={{
                          flex: 1,
                          py: 2.2,
                          fontWeight: 700,
                          fontSize: "0.82rem",
                          borderRadius: "12px",
                          color: isSelected ? "#ffffff" : opt.color,
                          background: isSelected ? opt.color : opt.bg,
                          border: `1px solid ${isSelected ? opt.color : "transparent"}`,
                          cursor: "pointer",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            transform: "translateY(-1px)",
                            background: isSelected ? opt.color : "rgba(255, 255, 255, 0.08)",
                          },
                        }}
                      />
                    );
                  })}
                </Stack>
              </Grid>
            </Grid>

            {/* Date and Time Row */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography sx={fieldLabelStyle}>Due Date</Typography>
                <TextField
                  fullWidth
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                  disabled={loading}
                  sx={dateTimeInputStyles}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography sx={fieldLabelStyle}>Due Time (WAT / UTC+1)</Typography>
                <TextField
                  fullWidth
                  type="time"
                  name="dueTime"
                  value={formData.dueTime}
                  onChange={handleChange}
                  disabled={loading}
                  sx={dateTimeInputStyles}
                />
              </Grid>
            </Grid>

            {/* Edit Mode: "Done" Status Toggle */}
            {currentTodo && (
              <Box
                sx={{
                  p: 2,
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              >
                <FormControlLabel
                  control={
                    <Switch
                      name="done"
                      checked={formData.done}
                      onChange={handleChange}
                      disabled={loading}
                      sx={customSwitchStyles}
                    />
                  }
                  label={
                    <Typography sx={{ color: "#ffffff", fontWeight: 600, fontSize: "0.92rem" }}>
                      Mark this task as Completed
                    </Typography>
                  }
                />
              </Box>
            )}

            {/* Team Meeting Switch */}
            <Box
              sx={{
                p: 2,
                borderRadius: "14px",
                background: formData.isMeeting ? "rgba(99, 102, 241, 0.08)" : "rgba(255, 255, 255, 0.03)",
                border: `1px solid ${formData.isMeeting ? "rgba(99, 102, 241, 0.3)" : "rgba(255, 255, 255, 0.08)"}`,
                transition: "all 0.3s ease",
              }}
            >
              <FormControlLabel
                control={
                  <Switch
                    name="isMeeting"
                    checked={formData.isMeeting}
                    onChange={handleChange}
                    disabled={loading}
                    sx={customSwitchStyles}
                  />
                }
                label={
                  <Box>
                    <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.95rem" }}>
                      Team Collaboration & Meeting
                    </Typography>
                    <Typography sx={{ color: "#9aa4bf", fontSize: "0.8rem" }}>
                      Invite participants and notify attendees with calendar invites.
                    </Typography>
                  </Box>
                }
              />
            </Box>

            {/* Meeting Members Section */}
            {formData.isMeeting && (
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: "16px",
                  background: "rgba(13, 21, 39, 0.7)",
                  border: "1px solid rgba(34, 211, 238, 0.2)",
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "#22d3ee",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    mb: 1.8,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <MeetingIcon fontSize="small" /> Add Meeting Attendees
                </Typography>

                <Grid container spacing={1.5} alignItems="center">
                  <Grid item xs={12} sm={5}>
                    <TextField
                      fullWidth
                      size="small"
                      placeholder="Attendee Name (Optional)"
                      value={newMemberName}
                      onChange={(e) => setNewMemberName(e.target.value)}
                      disabled={loading}
                      sx={inputStyles}
                    />
                  </Grid>
                  <Grid item xs={12} sm={5}>
                    <TextField
                      fullWidth
                      size="small"
                      type="email"
                      placeholder="Attendee Email *"
                      value={newMemberEmail}
                      onChange={(e) => setNewMemberEmail(e.target.value)}
                      disabled={loading}
                      sx={inputStyles}
                    />
                  </Grid>
                  <Grid item xs={12} sm={2}>
                    <Button
                      fullWidth
                      onClick={handleAddMember}
                      disabled={loading}
                      startIcon={<AddMemberIcon />}
                      sx={{
                        py: 1,
                        borderRadius: "10px",
                        fontWeight: 700,
                        textTransform: "none",
                        color: "#05070d",
                        background: "linear-gradient(135deg, #22d3ee 0%, #06b6d4 100%)",
                        boxShadow: "0 4px 14px rgba(34, 211, 238, 0.4)",
                        "&:hover": { background: "#38bdf8" },
                      }}
                    >
                      Add
                    </Button>
                  </Grid>
                </Grid>

                {/* Added Members List */}
                <Box sx={{ mt: 2.5 }}>
                  <Typography sx={{ color: "#9aa4bf", fontSize: "0.82rem", fontWeight: 600, mb: 1 }}>
                    Confirmed Attendees ({formData.meetingMembers.length})
                  </Typography>

                  {formData.meetingMembers.length > 0 ? (
                    <Stack spacing={1}>
                      {formData.meetingMembers.map((member, index) => (
                        <Paper
                          key={index}
                          elevation={0}
                          sx={{
                            p: 1.2,
                            px: 2,
                            borderRadius: "12px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            background: "rgba(255, 255, 255, 0.03)",
                            border: "1px solid rgba(255, 255, 255, 0.06)",
                          }}
                        >
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar
                              sx={{
                                width: 32,
                                height: 32,
                                fontSize: "0.8rem",
                                fontWeight: 800,
                                background: "linear-gradient(135deg, #6366f1, #22d3ee)",
                              }}
                            >
                              {(member.name || member.email)[0].toUpperCase()}
                            </Avatar>
                            <Box>
                              <Typography sx={{ color: "#ffffff", fontWeight: 600, fontSize: "0.88rem" }}>
                                {member.name}
                              </Typography>
                              <Typography sx={{ color: "#64748b", fontSize: "0.78rem" }}>
                                {member.email}
                              </Typography>
                            </Box>
                          </Stack>

                          <Tooltip title="Remove attendee">
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveMember(index)}
                              disabled={loading}
                              sx={{
                                color: "#ef4444",
                                "&:hover": { background: "rgba(239, 68, 68, 0.15)" },
                              }}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Paper>
                      ))}
                    </Stack>
                  ) : (
                    <Typography sx={{ color: "#64748b", fontSize: "0.82rem", fontStyle: "italic" }}>
                      No members added yet. Add at least one team member above.
                    </Typography>
                  )}
                </Box>
              </Box>
            )}

            <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 1 }} />

            {/* Action Buttons */}
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} pt={1}>
              <Button
                type="submit"
                disabled={loading}
                startIcon={!loading && (currentTodo ? <EditIcon /> : <AddTaskIcon />)}
                sx={{
                  flex: 1,
                  py: 1.5,
                  borderRadius: "12px",
                  fontWeight: 800,
                  fontSize: "0.98rem",
                  textTransform: "none",
                  color: "#ffffff",
                  background: currentTodo
                    ? "linear-gradient(135deg, #0284c7 0%, #22d3ee 100%)"
                    : "linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)",
                  boxShadow: "0 10px 25px -5px rgba(99, 102, 241, 0.4)",
                  transition: "all 0.25s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 15px 30px -5px rgba(34, 211, 238, 0.5)",
                  },
                }}
              >
                {loading ? (
                  <CircularProgress size={24} sx={{ color: "#ffffff" }} />
                ) : currentTodo ? (
                  "Update Task"
                ) : (
                  "Create Task"
                )}
              </Button>

              {currentTodo && (
                <Button
                  type="button"
                  onClick={resetForm}
                  disabled={loading}
                  startIcon={<CancelIcon />}
                  sx={{
                    py: 1.5,
                    px: 3,
                    borderRadius: "12px",
                    fontWeight: 700,
                    textTransform: "none",
                    color: "#cbd5e1",
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(255, 255, 255, 0.12)",
                    "&:hover": {
                      background: "rgba(255, 255, 255, 0.1)",
                      borderColor: "rgba(255, 255, 255, 0.25)",
                    },
                  }}
                >
                  Cancel
                </Button>
              )}
            </Stack>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}

// Reusable label styling
const fieldLabelStyle = {
  display: "block",
  color: "#cbd5e1",
  fontSize: "0.84rem",
  fontWeight: 700,
  mb: 0.8,
};

// Modern dark input field styles
const inputStyles = {
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    borderRadius: "12px",
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    transition: "all 0.2s ease-in-out",
    "& fieldset": { border: "none" },
    "&:hover": {
      background: "rgba(255, 255, 255, 0.06)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
    },
    "&.Mui-focused": {
      background: "rgba(255, 255, 255, 0.07)",
      border: "1px solid #22d3ee",
      boxShadow: "0 0 15px -3px rgba(34, 211, 238, 0.35)",
    },
  },
  "& input::placeholder, & textarea::placeholder": {
    color: "#64748b",
    opacity: 1,
  },
};

// Date & Time native picker styles for dark mode
const dateTimeInputStyles = {
  ...inputStyles,
  "& input": {
    colorScheme: "dark",
  },
};

// Custom Switch Styling
const customSwitchStyles = {
  "& .MuiSwitch-switchBase.Mui-checked": {
    color: "#22d3ee",
    "&:hover": { backgroundColor: "rgba(34, 211, 238, 0.08)" },
  },
  "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track": {
    backgroundColor: "#6366f1",
  },
  "& .MuiSwitch-track": {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },
};

export default Form;