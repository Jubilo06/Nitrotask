import React, { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { TodoContext } from "./TodoProvider";

import {
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  Grid,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Chip,
  Avatar,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Divider,
  Tooltip,
} from "@mui/material";

import {
  PersonRounded as PersonIcon,
  EmailRounded as EmailIcon,
  LockRounded as LockIcon,
  KeyRounded as KeyIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  CalendarMonthRounded as CalendarIcon,
  EditRounded as EditIcon,
  DeleteForeverRounded as DangerIcon,
  CheckCircleRounded as SuccessIcon,
  ArrowBackRounded as BackIcon,
  LogoutRounded as LogoutIcon,
  AssignmentTurnedInRounded as TaskIcon,
  ChecklistRounded as ChecklistIcon,
  GroupsRounded as MeetingIcon,
  FlagRounded as PriorityIcon,
  CloseRounded as CancelIcon,
  SaveRounded as SaveIcon,
  ShieldRounded as SecurityIcon,
} from "@mui/icons-material";

function ProfilePage() {
  const {
    user,
    fetchUserProfile,
    updateUserProfile,
    deleteAccount,
    logout,
  } = useContext(AuthContext);

  const {
    todos = [],
    setTodos,
    loadUserTodos,
    loading: loadingTodos,
    error: todoError,
  } = useContext(TodoContext);

  const navigate = useNavigate();

  // Local state for profile editing
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  // Password visibility toggles
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // UI state
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  // Account deletion dialog state
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);

  // Load user profile
  useEffect(() => {
    const loadProfile = async () => {
      setIsLoading(true);
      setError("");
      if (user) {
        setUsername(user.username || "");
        setEmail(user.email || "");
        setIsLoading(false);
      } else {
        try {
          if (fetchUserProfile) await fetchUserProfile();
        } catch (err) {
          setError("Failed to load profile. Please log in again.");
          if (logout) logout();
          navigate("/login");
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadProfile();
  }, [user, fetchUserProfile, logout, navigate]);

  // Load user tasks
  useEffect(() => {
    if (user && loadUserTodos) {
      loadUserTodos();
    } else if (setTodos) {
      setTodos([]);
    }
  }, [user, loadUserTodos, setTodos]);

  // Save profile updates
  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!username.trim() || !email.trim()) {
      setError("Username and email cannot be empty.");
      return;
    }

    const updatedData = { username: username.trim(), email: email.trim() };

    if (newPassword) {
      if (!currentPassword) {
        setError("Current password is required to set a new password.");
        return;
      }
      if (newPassword.length < 6) {
        setError("New password must be at least 6 characters long.");
        return;
      }
      if (newPassword !== confirmNewPassword) {
        setError("New passwords do not match.");
        return;
      }
      updatedData.currentPassword = currentPassword;
      updatedData.newPassword = newPassword;
    }

    setIsSubmitting(true);
    try {
      await updateUserProfile(updatedData);
      setSuccessMessage("Profile updated successfully!");
      setIsEditing(false);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmNewPassword("");
    } catch (err) {
      setError(err.message || "Failed to update profile.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete account confirmation
  const handleConfirmDeleteAccount = async () => {
    setIsDeletingAccount(true);
    try {
      await deleteAccount();
      setDeleteDialogOpen(false);
      navigate("/register");
    } catch (err) {
      setError(err.message || "Failed to delete account.");
    } finally {
      setIsDeletingAccount(false);
    }
  };

  const handleCancelEdit = () => {
    if (user) {
      setUsername(user.username || "");
      setEmail(user.email || "");
    }
    setCurrentPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setError("");
    setIsEditing(false);
  };

  // Helper for priority color badges
  const getPriorityBadge = (priority) => {
    switch (Number(priority)) {
      case 2:
        return { label: "High", color: "#ef4444", bg: "rgba(239, 68, 68, 0.12)" };
      case 1:
        return { label: "Medium", color: "#f59e0b", bg: "rgba(245, 158, 11, 0.12)" };
      default:
        return { label: "Low", color: "#10b981", bg: "rgba(16, 185, 129, 0.12)" };
    }
  };

  // Loading Screen
  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#05070d",
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress sx={{ color: "#22d3ee" }} />
          <Typography sx={{ color: "#9aa4bf" }}>Loading your profile…</Typography>
        </Stack>
      </Box>
    );
  }

  // Not logged in fallback
  if (!user) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#05070d",
          px: 2,
        }}
      >
        <Paper
          sx={{
            p: 4,
            textAlign: "center",
            maxWidth: 420,
            borderRadius: "20px",
            background: "rgba(15, 23, 42, 0.8)",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <Typography variant="h6" sx={{ color: "#fff", fontWeight: 700, mb: 1 }}>
            Session Required
          </Typography>
          <Typography sx={{ color: "#9aa4bf", mb: 3 }}>
            You must be logged in to view and manage your profile.
          </Typography>
          <Button
            component={Link}
            to="/login"
            variant="contained"
            sx={{
              background: "linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: "12px",
            }}
          >
            Go to Login
          </Button>
        </Paper>
      </Box>
    );
  }

  const completedCount = todos.filter((t) => t.done).length;
  const pendingCount = todos.length - completedCount;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #05070d 0%, #0a0f1e 50%, #070b16 100%)",
        color: "#f5f7ff",
        py: { xs: 10, md: 12 },
        px: { xs: 2, sm: 3 },
        position: "relative",
      }}
    >
      {/* Background Ambience Glow */}
      <Box
        sx={{
          position: "absolute",
          top: "15%",
          left: "50%",
          transform: "translateX(-50%)",
          width: { xs: 320, md: 680 },
          height: { xs: 320, md: 680 },
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(60px)",
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Navigation Breadcrumb Row */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
          <Button
            component={Link}
            to="/todos"
            startIcon={<BackIcon />}
            sx={{
              color: "#9aa4bf",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.88rem",
              "&:hover": { color: "#22d3ee", background: "transparent" },
            }}
          >
            Back to Tasks
          </Button>

          <Button
            onClick={() => {
              if (logout) logout();
              navigate("/login");
            }}
            startIcon={<LogoutIcon />}
            sx={{
              color: "#f87171",
              textTransform: "none",
              fontWeight: 600,
              fontSize: "0.85rem",
              background: "rgba(239, 68, 68, 0.08)",
              border: "1px solid rgba(239, 68, 68, 0.2)",
              borderRadius: "10px",
              px: 2,
              "&:hover": { background: "rgba(239, 68, 68, 0.15)" },
            }}
          >
            Log Out
          </Button>
        </Stack>

        {/* ================= USER BANNER ================= */}
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: "24px",
            background: "rgba(10, 15, 30, 0.78)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
            mb: 4,
          }}
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={3}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
          >
            <Stack direction="row" spacing={2.5} alignItems="center">
              <Avatar
                sx={{
                  width: { xs: 68, sm: 80 },
                  height: { xs: 68, sm: 80 },
                  fontSize: { xs: "1.8rem", sm: "2.2rem" },
                  fontWeight: 900,
                  color: "#ffffff",
                  background: "linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)",
                  boxShadow: "0 10px 25px -5px rgba(99, 102, 241, 0.5)",
                }}
              >
                {(user.username || "U")[0].toUpperCase()}
              </Avatar>

              <Box>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 900,
                    letterSpacing: "-0.03em",
                    fontSize: { xs: "1.6rem", sm: "2rem" },
                    color: "#ffffff",
                  }}
                >
                  {user.username}
                </Typography>

                <Typography sx={{ color: "#9aa4bf", fontSize: "0.92rem", mt: 0.2 }}>
                  {user.email}
                </Typography>

                {user.createdAt && (
                  <Stack direction="row" spacing={0.8} alignItems="center" mt={0.8}>
                    <CalendarIcon sx={{ fontSize: "0.95rem", color: "#64748b" }} />
                    <Typography sx={{ color: "#64748b", fontSize: "0.8rem", fontWeight: 600 }}>
                      Member since {new Date(user.createdAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                    </Typography>
                  </Stack>
                )}
              </Box>
            </Stack>

            {/* Quick Metrics */}
            <Stack direction="row" spacing={1.5}>
              <Box
                sx={{
                  px: 2.2,
                  py: 1.2,
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "#818cf8", fontWeight: 800, fontSize: "1.2rem", lineHeight: 1 }}>
                  {todos.length}
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", mt: 0.4 }}>
                  Total
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 2.2,
                  py: 1.2,
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "#10b981", fontWeight: 800, fontSize: "1.2rem", lineHeight: 1 }}>
                  {completedCount}
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", mt: 0.4 }}>
                  Done
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 2.2,
                  py: 1.2,
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "#f59e0b", fontWeight: 800, fontSize: "1.2rem", lineHeight: 1 }}>
                  {pendingCount}
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", mt: 0.4 }}>
                  Pending
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Paper>

        {/* Global Feedback Banners */}
        {error && (
          <Alert
            severity="error"
            variant="filled"
            sx={{
              mb: 3,
              borderRadius: "12px",
              background: "rgba(239, 68, 68, 0.2)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
              color: "#fca5a5",
            }}
          >
            {error}
          </Alert>
        )}

        {successMessage && (
          <Alert
            icon={<SuccessIcon fontSize="inherit" />}
            severity="success"
            variant="filled"
            sx={{
              mb: 3,
              borderRadius: "12px",
              background: "rgba(34, 197, 94, 0.2)",
              border: "1px solid rgba(34, 197, 94, 0.4)",
              color: "#86efac",
            }}
          >
            {successMessage}
          </Alert>
        )}

        {/* ================= MAIN SPLIT GRID ================= */}
        <Grid container spacing={3.5}>
          {/* LEFT COLUMN: Profile & Security Studio */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "24px",
                background: "rgba(10, 15, 30, 0.78)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <Box>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 800, color: "#ffffff" }}>
                      Account & Security
                    </Typography>
                    <Typography sx={{ color: "#9aa4bf", fontSize: "0.85rem" }}>
                      Manage your personal identity and login credentials.
                    </Typography>
                  </Box>

                  {!isEditing && (
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => setIsEditing(true)}
                      sx={{
                        color: "#22d3ee",
                        background: "rgba(34, 211, 238, 0.08)",
                        border: "1px solid rgba(34, 211, 238, 0.25)",
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: 700,
                        fontSize: "0.82rem",
                        px: 1.8,
                        "&:hover": { background: "rgba(34, 211, 238, 0.16)" },
                      }}
                    >
                      Edit Profile
                    </Button>
                  )}
                </Stack>

                {/* VIEW MODE */}
                {!isEditing ? (
                  <Stack spacing={2.5}>
                    <Box sx={infoCardStyle}>
                      <Typography sx={infoLabelStyle}>Username</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                        <PersonIcon sx={{ color: "#6366f1", fontSize: "1.2rem" }} />
                        <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.98rem" }}>
                          {user.username}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box sx={infoCardStyle}>
                      <Typography sx={infoLabelStyle}>Email Address</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                        <EmailIcon sx={{ color: "#22d3ee", fontSize: "1.2rem" }} />
                        <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.98rem" }}>
                          {user.email}
                        </Typography>
                      </Stack>
                    </Box>

                    <Box sx={infoCardStyle}>
                      <Typography sx={infoLabelStyle}>Password Security</Typography>
                      <Stack direction="row" spacing={1} alignItems="center" mt={0.5}>
                        <LockIcon sx={{ color: "#10b981", fontSize: "1.2rem" }} />
                        <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.98rem" }}>
                          ••••••••••••
                        </Typography>
                        <Chip
                          label="Encrypted"
                          size="small"
                          sx={{
                            ml: 1,
                            height: "20px",
                            fontSize: "0.68rem",
                            fontWeight: 700,
                            color: "#10b981",
                            background: "rgba(16, 185, 129, 0.1)",
                            border: "1px solid rgba(16, 185, 129, 0.25)",
                          }}
                        />
                      </Stack>
                    </Box>
                  </Stack>
                ) : (
                  /* EDIT MODE FORM */
                  <Box component="form" onSubmit={handleProfileUpdate} noValidate>
                    <Stack spacing={2.2}>
                      <Box>
                        <Typography sx={fieldLabelStyle}>Username</Typography>
                        <TextField
                          fullWidth
                          size="small"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          required
                          sx={inputStyles}
                        />
                      </Box>

                      <Box>
                        <Typography sx={fieldLabelStyle}>Email Address</Typography>
                        <TextField
                          fullWidth
                          size="small"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          sx={inputStyles}
                        />
                      </Box>

                      <Divider sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 1 }} />

                      <Box>
                        <Typography
                          variant="subtitle2"
                          sx={{ color: "#22d3ee", fontWeight: 700, mb: 1.5, display: "flex", alignItems: "center", gap: 0.8 }}
                        >
                          <SecurityIcon fontSize="small" /> Change Password (Optional)
                        </Typography>

                        <Stack spacing={2}>
                          <TextField
                            fullWidth
                            size="small"
                            type={showCurrentPassword ? "text" : "password"}
                            placeholder="Current Password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    size="small"
                                    onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                    sx={{ color: "#9aa4bf" }}
                                  >
                                    {showCurrentPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                            sx={inputStyles}
                          />

                          <TextField
                            fullWidth
                            size="small"
                            type={showNewPassword ? "text" : "password"}
                            placeholder="New Password (min 6 chars)"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    size="small"
                                    onClick={() => setShowNewPassword(!showNewPassword)}
                                    sx={{ color: "#9aa4bf" }}
                                  >
                                    {showNewPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                            sx={inputStyles}
                          />

                          <TextField
                            fullWidth
                            size="small"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm New Password"
                            value={confirmNewPassword}
                            onChange={(e) => setConfirmNewPassword(e.target.value)}
                            InputProps={{
                              endAdornment: (
                                <InputAdornment position="end">
                                  <IconButton
                                    size="small"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    sx={{ color: "#9aa4bf" }}
                                  >
                                    {showConfirmPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                            sx={inputStyles}
                          />
                        </Stack>
                      </Box>

                      <Stack direction="row" spacing={1.5} pt={1}>
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          startIcon={!isSubmitting && <SaveIcon />}
                          sx={{
                            flex: 1,
                            py: 1.2,
                            borderRadius: "10px",
                            fontWeight: 700,
                            textTransform: "none",
                            color: "#ffffff",
                            background: "linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)",
                            "&:hover": { background: "linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)" },
                          }}
                        >
                          {isSubmitting ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Save Changes"}
                        </Button>

                        <Button
                          type="button"
                          onClick={handleCancelEdit}
                          disabled={isSubmitting}
                          startIcon={<CancelIcon />}
                          sx={{
                            px: 2.5,
                            borderRadius: "10px",
                            fontWeight: 600,
                            textTransform: "none",
                            color: "#cbd5e1",
                            background: "rgba(255, 255, 255, 0.05)",
                            "&:hover": { background: "rgba(255, 255, 255, 0.1)" },
                          }}
                        >
                          Cancel
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                )}
              </Box>

              {/* DANGER ZONE (Delete Account) */}
              <Box
                sx={{
                  mt: 4,
                  p: 2.5,
                  borderRadius: "16px",
                  background: "rgba(239, 68, 68, 0.06)",
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
                  <Box>
                    <Typography sx={{ color: "#f87171", fontWeight: 800, fontSize: "0.95rem" }}>
                      Danger Zone
                    </Typography>
                    <Typography sx={{ color: "#9aa4bf", fontSize: "0.78rem" }}>
                      Permanently delete your profile and all associated tasks.
                    </Typography>
                  </Box>

                  <Button
                    size="small"
                    startIcon={<DangerIcon />}
                    onClick={() => setDeleteDialogOpen(true)}
                    sx={{
                      color: "#ffffff",
                      background: "#ef4444",
                      fontWeight: 700,
                      textTransform: "none",
                      fontSize: "0.8rem",
                      borderRadius: "10px",
                      px: 2,
                      py: 0.8,
                      "&:hover": { background: "#dc2626" },
                    }}
                  >
                    Delete Account
                  </Button>
                </Stack>
              </Box>
            </Paper>
          </Grid>

          {/* RIGHT COLUMN: Tasks Snapshot Feed */}
          <Grid item xs={12} md={6}>
            <Paper
              elevation={0}
              sx={{
                p: { xs: 3, sm: 4 },
                borderRadius: "24px",
                background: "rgba(10, 15, 30, 0.78)",
                backdropFilter: "blur(20px)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#ffffff" }}>
                    Your Tasks Snapshot
                  </Typography>
                  <Typography sx={{ color: "#9aa4bf", fontSize: "0.85rem" }}>
                    Overview of your milestones and team commitments.
                  </Typography>
                </Box>

                <Button
                  component={Link}
                  to="/todos"
                  size="small"
                  sx={{
                    color: "#22d3ee",
                    textTransform: "none",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                  }}
                >
                  Manage All →
                </Button>
              </Stack>

              {loadingTodos ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
                  <CircularProgress size={30} sx={{ color: "#22d3ee" }} />
                </Box>
              ) : todos.length === 0 ? (
                <Box
                  sx={{
                    py: 8,
                    textAlign: "center",
                    border: "1px dashed rgba(255, 255, 255, 0.12)",
                    borderRadius: "16px",
                  }}
                >
                  <TaskIcon sx={{ fontSize: "2.8rem", color: "#64748b", mb: 1 }} />
                  <Typography sx={{ color: "#ffffff", fontWeight: 700 }}>
                    No tasks created yet
                  </Typography>
                  <Typography sx={{ color: "#9aa4bf", fontSize: "0.85rem", mt: 0.5, mb: 2 }}>
                    Ready to start organizing your life?
                  </Typography>
                  <Button
                    component={Link}
                    to="/todos"
                    size="small"
                    variant="contained"
                    sx={{
                      background: "linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)",
                      textTransform: "none",
                      fontWeight: 700,
                      borderRadius: "10px",
                    }}
                  >
                    Create Your First Task
                  </Button>
                </Box>
              ) : (
                <Stack spacing={1.5} sx={{ maxHeight: "560px", overflowY: "auto", pr: 0.5 }}>
                  {todos.map((item) => {
                    const priority = getPriorityBadge(item.priority);
                    return (
                      <Paper
                        key={item._id}
                        elevation={0}
                        sx={{
                          p: 2,
                          borderRadius: "14px",
                          background: item.done ? "rgba(255, 255, 255, 0.02)" : "rgba(255, 255, 255, 0.04)",
                          border: "1px solid rgba(255, 255, 255, 0.06)",
                        }}
                      >
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={1.5}>
                          <Box sx={{ flex: 1, minWidth: 0 }}>
                            <Typography
                              sx={{
                                color: item.done ? "#64748b" : "#ffffff",
                                fontWeight: 700,
                                fontSize: "0.95rem",
                                textDecoration: item.done ? "line-through" : "none",
                                wordBreak: "break-word",
                              }}
                            >
                              {item.name}
                            </Typography>

                            {item.description && (
                              <Typography
                                sx={{
                                  color: "#9aa4bf",
                                  fontSize: "0.82rem",
                                  mt: 0.4,
                                  lineHeight: 1.4,
                                  textDecoration: item.done ? "line-through" : "none",
                                }}
                              >
                                {item.description}
                              </Typography>
                            )}

                            {/* Badges */}
                            <Stack direction="row" spacing={0.8} alignItems="center" flexWrap="wrap" gap={0.8} mt={1.2}>
                              <Chip
                                label={item.category || "General"}
                                size="small"
                                sx={{
                                  height: "22px",
                                  fontSize: "0.7rem",
                                  fontWeight: 700,
                                  color: "#cbd5e1",
                                  background: "rgba(255, 255, 255, 0.05)",
                                }}
                              />

                              <Chip
                                label={priority.label}
                                size="small"
                                sx={{
                                  height: "22px",
                                  fontSize: "0.7rem",
                                  fontWeight: 700,
                                  color: priority.color,
                                  background: priority.bg,
                                }}
                              />

                              {item.dueDate && (
                                <Chip
                                  label={new Date(item.dueDate).toLocaleDateString()}
                                  size="small"
                                  sx={{
                                    height: "22px",
                                    fontSize: "0.7rem",
                                    fontWeight: 700,
                                    color: "#38bdf8",
                                    background: "rgba(56, 189, 248, 0.08)",
                                  }}
                                />
                              )}

                              {item.isMeeting && (
                                <Chip
                                  icon={<MeetingIcon sx={{ fontSize: "0.8rem !important", color: "#c084fc" }} />}
                                  label={`Meeting (${item.meetingMembers?.length || 0})`}
                                  size="small"
                                  sx={{
                                    height: "22px",
                                    fontSize: "0.7rem",
                                    fontWeight: 700,
                                    color: "#c084fc",
                                    background: "rgba(192, 132, 252, 0.1)",
                                  }}
                                />
                              )}
                            </Stack>
                          </Box>

                          <Chip
                            label={item.done ? "Done" : "Pending"}
                            size="small"
                            sx={{
                              fontWeight: 700,
                              fontSize: "0.72rem",
                              color: item.done ? "#10b981" : "#f59e0b",
                              background: item.done ? "rgba(16, 185, 129, 0.12)" : "rgba(245, 158, 11, 0.12)",
                              border: `1px solid ${item.done ? "rgba(16, 185, 129, 0.3)" : "rgba(245, 158, 11, 0.3)"}`,
                            }}
                          />
                        </Stack>
                      </Paper>
                    );
                  })}
                </Stack>
              )}
            </Paper>
          </Grid>
        </Grid>
      </Container>

      {/* ================= DELETE ACCOUNT CONFIRMATION MODAL ================= */}
      <Dialog
        open={deleteDialogOpen}
        onClose={() => !isDeletingAccount && setDeleteDialogOpen(false)}
        PaperProps={{
          sx: {
            borderRadius: "20px",
            background: "rgba(10, 15, 30, 0.95)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
            color: "#ffffff",
            p: 1.5,
            maxWidth: 420,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800, fontSize: "1.2rem", color: "#f87171" }}>
          Delete Account Permanently?
        </DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ color: "#9aa4bf", fontSize: "0.92rem" }}>
            This action cannot be undone. All your personal profile data, scheduled tasks, and team meeting details will be erased permanently from NitroTask.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
          <Button
            onClick={() => setDeleteDialogOpen(false)}
            disabled={isDeletingAccount}
            sx={{
              textTransform: "none",
              color: "#9aa4bf",
              fontWeight: 600,
              borderRadius: "10px",
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDeleteAccount}
            disabled={isDeletingAccount}
            variant="contained"
            sx={{
              textTransform: "none",
              fontWeight: 700,
              borderRadius: "10px",
              background: "#ef4444",
              "&:hover": { background: "#dc2626" },
            }}
          >
            {isDeletingAccount ? <CircularProgress size={20} sx={{ color: "#fff" }} /> : "Yes, Delete Account"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

// Reusable micro-styles
const infoCardStyle = {
  p: 2,
  borderRadius: "14px",
  background: "rgba(255, 255, 255, 0.03)",
  border: "1px solid rgba(255, 255, 255, 0.06)",
};

const infoLabelStyle = {
  color: "#64748b",
  fontSize: "0.75rem",
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: "0.05em",
};

const fieldLabelStyle = {
  color: "#cbd5e1",
  fontSize: "0.82rem",
  fontWeight: 700,
  mb: 0.6,
};

const inputStyles = {
  "& .MuiOutlinedInput-root": {
    color: "#ffffff",
    borderRadius: "10px",
    background: "rgba(255, 255, 255, 0.04)",
    border: "1px solid rgba(255, 255, 255, 0.1)",
    "& fieldset": { border: "none" },
    "&:hover": {
      background: "rgba(255, 255, 255, 0.06)",
      border: "1px solid rgba(255, 255, 255, 0.2)",
    },
    "&.Mui-focused": {
      border: "1px solid #22d3ee",
      boxShadow: "0 0 12px -2px rgba(34, 211, 238, 0.3)",
    },
  },
};

export default ProfilePage;