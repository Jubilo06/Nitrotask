import React, { useContext, useEffect, useState } from "react";
import { TodoContext } from "./TodoProvider";
import TodoList from "./TodoList";
import Form from "./Form";
import TodoFooter from "./TodoFooter";
import {
  Box,
  Container,
  Stack,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Button,
  Breadcrumbs,
} from "@mui/material";

import {
  BoltRounded as BoltIcon,
  RefreshRounded as RefreshIcon,
  DashboardRounded as DashboardIcon,
  AddCircleOutlineRounded as AddIcon,
  FormatListBulletedRounded as ListIcon,
  KeyboardArrowDownRounded as DownArrowIcon,
} from "@mui/icons-material";

function TodosPage() {
  const { todos = [], error, fetchTodos, loading } = useContext(TodoContext);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Automatically fetch fresh tasks on mount
  useEffect(() => {
    if (fetchTodos) {
      fetchTodos();
    }
  }, [fetchTodos]);

  const handleManualRefresh = async () => {
    if (!fetchTodos || isRefreshing) return;
    setIsRefreshing(true);
    try {
      await fetchTodos();
    } catch (err) {
      console.error("Failed to refresh tasks:", err);
    } finally {
      setTimeout(() => setIsRefreshing(false), 600);
    }
  };

  const scrollToForm = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToList = () => {
    const listElement = document.getElementById("task-list-section");
    if (listElement) {
      listElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const pendingCount = todos.filter((t) => !t.done).length;
  const completedCount = todos.filter((t) => t.done).length;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "linear-gradient(135deg, #05070d 0%, #0a0f1e 50%, #070b16 100%)",
        color: "#f5f7ff",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      {/* Background Ambience Glows */}
      <Box
        sx={{
          position: "absolute",
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: { xs: 320, md: 720 },
          height: { xs: 320, md: 720 },
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(60px)",
          zIndex: 0,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: "40%",
          right: "-10%",
          width: { xs: 260, md: 540 },
          height: { xs: 260, md: 540 },
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(34, 211, 238, 0.08) 0%, transparent 70%)",
          pointerEvents: "none",
          filter: "blur(70px)",
          zIndex: 0,
        }}
      />

      {/* Main Workspace Body */}
      <Container
        maxWidth="lg"
        sx={{
          flex: 1,
          pt: { xs: 12, md: 14 },
          pb: { xs: 6, md: 8 },
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* ================= WORKSPACE HEADER ================= */}
        <Stack spacing={2} mb={{ xs: 3, md: 4 }}>
          {/* Top Breadcrumb / Status Row */}
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
            gap={1.5}
          >
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip
                icon={<BoltIcon sx={{ color: "#22d3ee !important", fontSize: "1rem !important" }} />}
                label="NitroTask Workspace"
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: "0.75rem",
                  color: "#22d3ee",
                  background: "rgba(34, 211, 238, 0.08)",
                  border: "1px solid rgba(34, 211, 238, 0.25)",
                  borderRadius: "100px",
                  px: 0.5,
                }}
              />
              <Typography sx={{ color: "#64748b", fontSize: "0.85rem", display: { xs: "none", sm: "block" } }}>
                • Productivity Dashboard
              </Typography>
            </Stack>

            {/* Quick Actions */}
            <Stack direction="row" spacing={1} alignItems="center">
              <Tooltip title="Refresh task data" arrow>
                <IconButton
                  size="small"
                  onClick={handleManualRefresh}
                  disabled={loading || isRefreshing}
                  sx={{
                    color: "#9aa4bf",
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "10px",
                    p: 0.8,
                    transition: "all 0.2s ease",
                    "&:hover": {
                      color: "#22d3ee",
                      background: "rgba(34, 211, 238, 0.1)",
                      borderColor: "rgba(34, 211, 238, 0.3)",
                    },
                  }}
                >
                  <RefreshIcon
                    fontSize="small"
                    sx={{
                      animation: isRefreshing ? "spin 0.8s linear infinite" : "none",
                      "@keyframes spin": {
                        "100%": { transform: "rotate(360deg)" },
                      },
                    }}
                  />
                </IconButton>
              </Tooltip>

              <Button
                size="small"
                onClick={scrollToList}
                startIcon={<ListIcon fontSize="small" />}
                sx={{
                  color: "#cbd5e1",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: 600,
                  fontSize: "0.82rem",
                  px: 1.5,
                  display: { xs: "none", sm: "inline-flex" },
                  "&:hover": {
                    background: "rgba(255, 255, 255, 0.08)",
                    color: "#22d3ee",
                  },
                }}
              >
                Jump to Tasks ({todos.length})
              </Button>
            </Stack>
          </Stack>

          {/* Headline & Metrics Banner */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ xs: "flex-start", sm: "flex-end" }}
            gap={2}
          >
            <Box>
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 900,
                  letterSpacing: "-0.04em",
                  fontSize: { xs: "2rem", sm: "2.6rem" },
                  lineHeight: 1.15,
                  background: "linear-gradient(180deg, #ffffff 40%, #94a3b8 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Task Command Center
              </Typography>
              <Typography sx={{ color: "#9aa4bf", fontSize: "0.95rem", mt: 0.6, maxWidth: 540 }}>
                Capture your goals, prioritize schedules, and coordinate team meetings from one unified studio.
              </Typography>
            </Box>

            {/* Live Counters */}
            <Stack direction="row" spacing={1.2}>
              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "#f59e0b", fontWeight: 800, fontSize: "1.1rem", lineHeight: 1.1 }}>
                  {pendingCount}
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase" }}>
                  To Do
                </Typography>
              </Box>

              <Box
                sx={{
                  px: 2,
                  py: 1,
                  borderRadius: "14px",
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  textAlign: "center",
                }}
              >
                <Typography sx={{ color: "#10b981", fontWeight: 800, fontSize: "1.1rem", lineHeight: 1.1 }}>
                  {completedCount}
                </Typography>
                <Typography sx={{ color: "#64748b", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase" }}>
                  Done
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Stack>

        {/* ================= SECTION 1: TASK CREATOR / EDITOR FORM ================= */}
        <Box sx={{ mb: { xs: 4, md: 5 } }}>
          <Form />
        </Box>

        {/* ================= SECTION 2: TASK LIST FEED ================= */}
        <Box id="task-list-section">
          <TodoList />
        </Box>
      </Container>

      {/* ================= SECTION 3: PINNED PRODUCTIVITY FOOTER ================= */}
      <TodoFooter />
    </Box>
  );
}

export default TodosPage;