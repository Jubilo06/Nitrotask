import React, { useContext, useMemo } from "react";
import { TodoContext } from "./TodoProvider";
import { Link } from "react-router-dom";
import {
  Box,
  Container,
  Stack,
  Typography,
  Divider,
  Tooltip,
} from "@mui/material";

import {
  BoltRounded as BoltIcon,
  CheckCircleRounded as DoneIcon,
  RadioButtonUncheckedRounded as PendingIcon,
  AssignmentRounded as TotalIcon,
  WarningAmberRounded as OverdueIcon,
  HomeRounded as HomeIcon,
  ChecklistRounded as TasksIcon,
  PersonRounded as ProfileIcon,
  GitHub as GitHubIcon,
} from "@mui/icons-material";

/* ---------------- Animated SVG Progress Ring ---------------- */
function ProgressRing({ percentage, size = 76, stroke = 6 }) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <Box sx={{ position: "relative", width: size, height: size, flexShrink: 0 }}>
      <svg width={size} height={size}>
        {/* Track */}
        <circle
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
          fill="none"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Animated progress arc */}
        <circle
          stroke="url(#footerProgressGradient)"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(.2,.8,.2,1)" }}
        />
        <defs>
          <linearGradient id="footerProgressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="50%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
      </svg>
      {/* Centered percentage label */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            fontSize: "0.78rem",
            fontWeight: 900,
            background: "linear-gradient(90deg,#818cf8,#22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.02em",
          }}
        >
          {percentage}%
        </Typography>
      </Box>
    </Box>
  );
}

/* ------------------- Single Stat Tile ------------------- */
function StatTile({ icon, value, label, accent }) {
  return (
    <Stack
      direction="row"
      spacing={1.2}
      alignItems="center"
      sx={{
        px: 1.8,
        py: 1.1,
        borderRadius: "14px",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.06)",
        transition: "all .25s ease",
        "&:hover": {
          background: "rgba(255,255,255,0.055)",
          borderColor: "rgba(34,211,238,0.3)",
          transform: "translateY(-2px)",
        },
      }}
    >
      <Box
        sx={{
          width: 34,
          height: 34,
          borderRadius: "10px",
          display: "grid",
          placeItems: "center",
          color: accent,
          background: `${accent}1f`,
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography
          sx={{ color: "#ffffff", fontWeight: 800, fontSize: "0.95rem", lineHeight: 1.1 }}
        >
          {value}
        </Typography>
        <Typography
          sx={{ color: "#7c86a5", fontSize: "0.66rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em" }}
        >
          {label}
        </Typography>
      </Box>
    </Stack>
  );
}

/* --------------------------- Footer --------------------------- */
function TodoFooter() {
  const { todos = [], completedtodo, totaltodo } = useContext(TodoContext);

  // Derive stats — prefer context values, fall back to computing from todos
  const total =
    typeof totaltodo === "number" ? totaltodo : todos.length;
  const completed =
    typeof completedtodo === "number"
      ? completedtodo
      : todos.filter((t) => t.done).length;

  const pending = Math.max(total - completed, 0);
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  const overdue = useMemo(
    () =>
      todos.filter(
        (t) => !t.done && t.dueDate && new Date(t.dueDate) < new Date()
      ).length,
    [todos]
  );

  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        background: "linear-gradient(180deg, #070b16 0%, #05070d 100%)",
        borderTop: "1px solid rgba(255,255,255,0.07)",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: -1,
          left: "20%",
          right: "20%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, #6366f1, #22d3ee, transparent)",
        },
      }}
    >
      <Container maxWidth="lg" sx={{ pt: 3.5, pb: 2.5 }}>
        {/* ================= TOP ROW: Brand · Stats · Ring ================= */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          alignItems={{ xs: "center", md: "center" }}
          justifyContent="space-between"
          spacing={{ xs: 3, md: 4 }}
        >
          {/* Brand */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box
              sx={{
                width: 42,
                height: 42,
                borderRadius: "12px",
                display: "grid",
                placeItems: "center",
                background: "linear-gradient(135deg,#6366f1 0%,#22d3ee 100%)",
                boxShadow: "0 8px 20px -6px rgba(99,102,241,0.6)",
                color: "#fff",
              }}
            >
              <BoltIcon fontSize="small" />
            </Box>
            <Box>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: "1.15rem",
                  letterSpacing: "-0.02em",
                  background: "linear-gradient(90deg,#818cf8,#22d3ee)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  lineHeight: 1.1,
                }}
              >
                ⚡ NitroTask
              </Typography>
              <Typography sx={{ color: "#7c86a5", fontSize: "0.72rem" }}>
                Turn chaos into clarity
              </Typography>
            </Box>
          </Stack>

          {/* Stat Tiles */}
          <Stack direction="row" spacing={1.2} flexWrap="wrap" justifyContent="center" useFlexGap>
            <StatTile
              icon={<TotalIcon fontSize="small" />}
              value={total}
              label="Total Tasks"
              accent="#818cf8"
            />
            <StatTile
              icon={<DoneIcon fontSize="small" />}
              value={completed}
              label="Completed"
              accent="#10b981"
            />
            <StatTile
              icon={<PendingIcon fontSize="small" />}
              value={pending}
              label="Pending"
              accent="#f59e0b"
            />
            {overdue > 0 && (
              <Tooltip title="Tasks past their due date" arrow>
                <Box>
                  <StatTile
                    icon={<OverdueIcon fontSize="small" />}
                    value={overdue}
                    label="Overdue"
                    accent="#ef4444"
                  />
                </Box>
              </Tooltip>
            )}
          </Stack>

          {/* Completion Ring */}
          <Stack direction="row" spacing={1.5} alignItems="center">
            <ProgressRing percentage={percentage} />
            <Box sx={{ display: { xs: "none", sm: "block" } }}>
              <Typography sx={{ color: "#ffffff", fontWeight: 700, fontSize: "0.8rem" }}>
                Productivity
              </Typography>
              <Typography sx={{ color: "#7c86a5", fontSize: "0.7rem", maxWidth: 110 }}>
                completion rate overall
              </Typography>
            </Box>
          </Stack>
        </Stack>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", my: 2.5 }} />

        {/* ================= BOTTOM ROW: Links · Copyright ================= */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems="center"
          spacing={{ xs: 2, sm: 2 }}
        >
          {/* Quick Navigation */}
          <Stack direction="row" spacing={0.5} flexWrap="wrap" justifyContent="center">
            {[
              { label: "Home", to: "/", icon: <HomeIcon sx={{ fontSize: "1rem" }} /> },
              { label: "My Tasks", to: "/todos", icon: <TasksIcon sx={{ fontSize: "1rem" }} /> },
              { label: "Profile", to: "/profile", icon: <ProfileIcon sx={{ fontSize: "1rem" }} /> },
            ].map((link) => (
              <Box
                key={link.label}
                component={Link}
                to={link.to}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 0.7,
                  px: 1.6,
                  py: 0.7,
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: "#9aa4bf",
                  border: "1px solid transparent",
                  transition: "all .2s ease",
                  "&:hover": {
                    color: "#22d3ee",
                    background: "rgba(34,211,238,0.06)",
                    borderColor: "rgba(34,211,238,0.2)",
                  },
                }}
              >
                {link.icon}
                {link.label}
              </Box>
            ))}
          </Stack>

          {/* Copyright / Credit */}
          {/* <Stack direction="row" spacing={1.2} alignItems="center">
            <Tooltip title="View on GitHub" arrow>
              <Box
                component="a"
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: "grid",
                  placeItems: "center",
                  width: 32,
                  height: 32,
                  borderRadius: "9px",
                  color: "#9aa4bf",
                  border: "1px solid rgba(255,255,255,0.08)",
                  transition: "all .2s ease",
                  "&:hover": {
                    color: "#ffffff",
                    borderColor: "rgba(255,255,255,0.25)",
                    background: "rgba(255,255,255,0.05)",
                  },
                }}
              >
                <GitHubIcon fontSize="small" />
              </Box>
            </Tooltip>
            <Typography sx={{ color: "#5b647f", fontSize: "0.78rem" }}>
              © {new Date().getFullYear()} NitroTask · Built by Temiloluwa Amusan
            </Typography>
          </Stack> */}
        </Stack>
      </Container>
    </Box>
  );
}

export default TodoFooter;