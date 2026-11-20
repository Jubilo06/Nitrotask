import React, { useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import { AuthContext } from "./AuthContext";
import LiquidEther from "./LiquidEther";
import task3 from "../assets/task3.webp";
import task5 from "../assets/task5.webp";

import {
  Box,
  Button,
  Container,
  Typography,
  Stack,
  Chip,
  Paper,
  Avatar,
  CircularProgress,
  GlobalStyles,
} from "@mui/material";

import {
  AddTaskRounded,
  FolderRounded,
  NotificationsActiveRounded,
  GroupsRounded,
  InsightsRounded,
  LockRounded,
  CheckCircleRounded,
  ArrowForwardRounded,
  ArrowDownwardRounded,
  TaskAltRounded,
  WhatshotRounded,
  StarRounded,
  RocketLaunchRounded,
  PersonAddRounded,
  LoginRounded,
  DashboardRounded,
  PersonRounded,
} from "@mui/icons-material";

/* ---------------------------------- THEME ---------------------------------- */
const C = {
  bg: "#05070d",
  surface: "rgba(255,255,255,0.04)",
  surfaceHover: "rgba(255,255,255,0.07)",
  border: "rgba(255,255,255,0.08)",
  text: "#f5f7ff",
  muted: "#9aa4bf",
  indigo: "#6366f1",
  cyan: "#22d3ee",
  violet: "#a855f7",
};

const gradientText = {
  background: "linear-gradient(90deg,#818cf8,#22d3ee,#a855f7,#818cf8)",
  backgroundSize: "200% auto",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  animation: "gradientShift 6s linear infinite",
};

const primaryBtn = {
  borderRadius: "14px",
  px: 3.5,
  py: 1.6,
  fontWeight: 700,
  textTransform: "none",
  fontSize: "1rem",
  color: "#fff",
  background: "linear-gradient(135deg,#6366f1 0%,#22d3ee 100%)",
  boxShadow: "0 12px 30px -8px rgba(99,102,241,0.55)",
  transition: "all .25s ease",
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow: "0 18px 40px -8px rgba(34,211,238,0.55)",
    background: "linear-gradient(135deg,#4f46e5 0%,#06b6d4 100%)",
  },
};

const ghostBtn = {
  borderRadius: "14px",
  px: 3.5,
  py: 1.6,
  fontWeight: 600,
  textTransform: "none",
  fontSize: "1rem",
  color: C.text,
  border: `1px solid ${C.border}`,
  background: C.surface,
  backdropFilter: "blur(10px)",
  transition: "all .25s ease",
  "&:hover": {
    background: C.surfaceHover,
    borderColor: "rgba(99,102,241,0.5)",
    transform: "translateY(-3px)",
  },
};

/* ------------------------------ SMALL HELPERS ------------------------------ */
const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

function useCountUp(end, duration = 1800, start = false, decimals = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(end * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration]);
  return decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString("en-US");
}

function StatCard({ end, suffix = "", decimals = 0, label, delay = 0 }) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const n = useCountUp(end, 1800, seen, decimals);

  return (
    <Box
      ref={ref}
      data-aos="zoom-in"
      data-aos-delay={delay}
      sx={{
        flex: { xs: "1 1 45%", md: 1 },
        p: 3.5,
        textAlign: "center",
        borderRadius: "20px",
        background: C.surface,
        border: `1px solid ${C.border}`,
        backdropFilter: "blur(12px)",
        transition: "all .3s ease",
        "&:hover": { borderColor: "rgba(34,211,238,0.4)", transform: "translateY(-4px)" },
      }}
    >
      <Typography variant="h3" sx={{ ...gradientText, fontWeight: 900, letterSpacing: "-0.03em" }}>
        {n}
        {suffix}
      </Typography>
      <Typography sx={{ color: C.muted, mt: 1, fontWeight: 600, fontSize: "0.9rem" }}>
        {label}
      </Typography>
    </Box>
  );
}

function FeatureCard({ icon, title, desc, delay }) {
  return (
    <Box
      data-aos="fade-up"
      data-aos-delay={delay}
      sx={{
        p: 3.5,
        borderRadius: "22px",
        background: C.surface,
        border: `1px solid ${C.border}`,
        backdropFilter: "blur(12px)",
        transition: "all .3s cubic-bezier(.2,.8,.2,1)",
        position: "relative",
        overflow: "hidden",
        "&:hover": {
          transform: "translateY(-8px)",
          borderColor: "rgba(99,102,241,0.45)",
          background: C.surfaceHover,
          boxShadow: "0 25px 50px -20px rgba(99,102,241,0.35)",
        },
        "&:hover .feature-icon": { transform: "rotate(-8deg) scale(1.08)" },
      }}
    >
      <Box
        className="feature-icon"
        sx={{
          width: 56,
          height: 56,
          borderRadius: "16px",
          display: "grid",
          placeItems: "center",
          mb: 2.5,
          color: "#fff",
          background: "linear-gradient(135deg,#6366f1,#22d3ee)",
          boxShadow: "0 10px 25px -8px rgba(99,102,241,0.6)",
          transition: "transform .3s ease",
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6" sx={{ color: C.text, fontWeight: 800, mb: 1 }}>
        {title}
      </Typography>
      <Typography sx={{ color: C.muted, lineHeight: 1.7, fontSize: "0.95rem" }}>
        {desc}
      </Typography>
    </Box>
  );
}

function FloatingChip({ icon, label, sx }) {
  return (
    <Chip
      icon={icon}
      label={label}
      sx={{
        position: "absolute",
        zIndex: 3,
        fontWeight: 700,
        color: C.text,
        background: "rgba(10,15,30,0.7)",
        backdropFilter: "blur(14px)",
        border: `1px solid ${C.border}`,
        borderRadius: "14px",
        px: 1.5,
        py: 2.2,
        boxShadow: "0 15px 35px -12px rgba(0,0,0,0.6)",
        animation: "floatY 5s ease-in-out infinite",
        "& .MuiChip-icon": { color: C.cyan },
        ...sx,
      }}
    />
  );
}

/* ---------------------------------- PAGE ---------------------------------- */
function WelcomePage() {
  const { user, isLoading } = useContext(AuthContext);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-out-cubic", once: true, offset: 80 });
    AOS.refresh();
  }, [user, isLoading]);

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: C.bg,
        }}
      >
        <Stack alignItems="center" spacing={2}>
          <CircularProgress sx={{ color: C.cyan }} />
          <Typography sx={{ color: C.muted }}>Loading your workspace…</Typography>
        </Stack>
      </Box>
    );
  }

  const features = [
    { icon: <AddTaskRounded />, title: "Smart Task Creation", desc: "Add tasks in seconds with due dates, tags and nested subtasks. Capture ideas before they slip away." },
    { icon: <FolderRounded />, title: "Organized Folders", desc: "Categorize work, personal or shopping lists into clean folders for ultimate clarity." },
    { icon: <NotificationsActiveRounded />, title: "Reminders That Stick", desc: "Never miss a deadline with customizable alerts via email, push or in-app pop-ups." },
    { icon: <GroupsRounded />, title: "Real-time Collaboration", desc: "Share lists with colleagues or family, assign tasks and track progress together live." },
    { icon: <InsightsRounded />, title: "Productivity Insights", desc: "Daily reports on habits, completion rates and streaks keep you motivated to improve." },
    { icon: <LockRounded />, title: "Private & Secure", desc: "Encrypted storage protects your data while themes and priorities make it truly yours." },
  ];

  return (
    <>
      <GlobalStyles
        styles={{
          html: { scrollBehavior: "smooth" },
          body: { background: C.bg },
          "::selection": { background: "rgba(99,102,241,0.4)", color: "#fff" },
          "@keyframes gradientShift": {
            "0%": { backgroundPosition: "0% 50%" },
            "100%": { backgroundPosition: "200% 50%" },
          },
          "@keyframes floatY": {
            "0%,100%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-14px)" },
          },
          "@keyframes scrollDot": {
            "0%": { transform: "translateY(0)", opacity: 1 },
            "70%": { transform: "translateY(14px)", opacity: 0 },
            "100%": { transform: "translateY(0)", opacity: 0 },
          },
          "@keyframes spinSlow": { to: { transform: "rotate(360deg)" } },
        }}
      />

      <Box sx={{ background: C.bg, color: C.text, overflow: "hidden" }}>
        {/* ================================ HERO ================================ */}
        <Box
          sx={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            pt: { xs: 14, md: 16 },
            pb: 10,
            overflow: "hidden",
          }}
        >
          {/* LiquidEther living background */}
          <Box sx={{ position: "absolute", inset: 0, opacity: 0.55, pointerEvents: "none" }}>
            <LiquidEther />
          </Box>
          {/* Dark fade so text stays readable */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              background:
                "radial-gradient(ellipse at 50% 0%, rgba(5,7,13,0) 0%, rgba(5,7,13,0.75) 70%, #05070d 100%)",
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
            <Stack alignItems="center" spacing={4} textAlign="center">
              <Chip
                data-aos="fade-down"
                icon={<RocketLaunchRounded sx={{ fontSize: "1.1rem !important" }} />}
                label="Trusted by 1,000,000+ task masters"
                sx={{
                  fontWeight: 700,
                  color: C.cyan,
                  background: "rgba(34,211,238,0.08)",
                  border: "1px solid rgba(34,211,238,0.25)",
                  borderRadius: "100px",
                  px: 1.5,
                  py: 2.2,
                  "& .MuiChip-icon": { color: C.cyan },
                }}
              />

              {user ? (
                <>
                  <Typography
                    data-aos="fade-up"
                    variant="h2"
                    sx={{
                      fontWeight: 900,
                      letterSpacing: "-0.04em",
                      lineHeight: 1.1,
                      fontSize: { xs: "2.4rem", sm: "3.4rem", md: "4.5rem" },
                    }}
                  >
                    Welcome back,
                    <br />
                    <Box component="span" sx={gradientText}>
                      {user.username}
                    </Box>
                  </Typography>
                  <Typography
                    data-aos="fade-up"
                    data-aos-delay="100"
                    sx={{ color: C.muted, maxWidth: 620, fontSize: "1.15rem", lineHeight: 1.7 }}
                  >
                    You're logged in and ready to roll. Pick up right where you left off —
                    your tasks are waiting.
                  </Typography>

                  <Stack
                    data-aos="fade-up"
                    data-aos-delay="200"
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ mt: 2 }}
                  >
                    <Button
                      component={Link}
                      to="/todos"
                      startIcon={<DashboardRounded />}
                      endIcon={<ArrowForwardRounded />}
                      sx={primaryBtn}
                    >
                      Go to My Tasks
                    </Button>
                    <Button
                      component={Link}
                      to="/profile"
                      startIcon={<PersonRounded />}
                      sx={ghostBtn}
                    >
                      Manage Profile
                    </Button>
                  </Stack>
                </>
              ) : (
                <>
                  <Typography
                    data-aos="fade-up"
                    variant="h1"
                    sx={{
                      fontWeight: 900,
                      letterSpacing: "-0.045em",
                      lineHeight: 1.05,
                      fontSize: { xs: "2.6rem", sm: "4rem", md: "5.2rem" },
                    }}
                  >
                    Turn Chaos
                    <br />
                    Into <Box component="span" sx={gradientText}>Clarity.</Box>
                  </Typography>

                  <Typography
                    data-aos="fade-up"
                    data-aos-delay="100"
                    sx={{ color: C.muted, maxWidth: 640, fontSize: { xs: "1rem", md: "1.2rem" }, lineHeight: 1.7 }}
                  >
                    NitroTask helps busy professionals, students and teams organize tasks,
                    hit deadlines and actually finish what they start — beautifully.
                  </Typography>

                  <Stack
                    data-aos="fade-up"
                    data-aos-delay="200"
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    sx={{ mt: 2 }}
                  >
                    <Button
                      component={Link}
                      to="/register"
                      startIcon={<PersonAddRounded />}
                      endIcon={<ArrowForwardRounded />}
                      sx={primaryBtn}
                    >
                      Get Started — It's Free
                    </Button>
                    <Button component={Link} to="/login" startIcon={<LoginRounded />} sx={ghostBtn}>
                      I already have an account
                    </Button>
                  </Stack>

                  <Button
                    data-aos="fade-up"
                    data-aos-delay="300"
                    onClick={() => scrollTo("features")}
                    sx={{
                      mt: 3,
                      color: C.muted,
                      textTransform: "none",
                      fontWeight: 600,
                      "&:hover": { color: C.cyan, background: "transparent" },
                    }}
                  >
                    Explore features
                    <ArrowDownwardRounded sx={{ ml: 1, animation: "floatY 2s ease-in-out infinite" }} />
                  </Button>
                </>
              )}
            </Stack>
          </Container>

          {/* Floating decorative chips */}
          <FloatingChip
            icon={<TaskAltRounded />}
            label="Design homepage — Done"
            sx={{ top: "22%", left: { xs: "-10%", sm: "6%" }, display: { xs: "none", md: "inline-flex" }, animationDelay: "0s" }}
          />
          <FloatingChip
            icon={<WhatshotRounded />}
            label="7-day streak 🔥"
            sx={{ top: "30%", right: { xs: "-10%", sm: "7%" }, display: { xs: "none", md: "inline-flex" }, animationDelay: "1.2s" }}
          />
          <FloatingChip
            icon={<StarRounded />}
            label="4.9 / 5 rating"
            sx={{ bottom: "18%", left: { xs: "-10%", sm: "10%" }, display: { xs: "none", md: "inline-flex" }, animationDelay: "2s" }}
          />

          {/* Scroll indicator */}
          {!user && (
            <Box
              sx={{
                position: "absolute",
                bottom: 28,
                left: "50%",
                transform: "translateX(-50%)",
                width: 26,
                height: 42,
                borderRadius: "20px",
                border: `2px solid ${C.border}`,
                display: "grid",
                justifyItems: "center",
                pt: 1,
              }}
            >
              <Box
                sx={{
                  width: 4,
                  height: 8,
                  borderRadius: "4px",
                  background: C.cyan,
                  animation: "scrollDot 1.8s ease-in-out infinite",
                }}
              />
            </Box>
          )}
        </Box>

        {/* ============================== FEATURES ============================== */}
        <Box id="features" sx={{ py: { xs: 10, md: 14 } }}>
          <Container maxWidth="lg">
            <Stack alignItems="center" spacing={2} mb={7} textAlign="center">
              <Chip
                label="FEATURES"
                data-aos="fade-up"
                sx={{
                  fontWeight: 800,
                  letterSpacing: "0.15em",
                  color: C.indigo,
                  background: "rgba(99,102,241,0.1)",
                  border: "1px solid rgba(99,102,241,0.3)",
                  borderRadius: "100px",
                }}
              />
              <Typography
                data-aos="fade-up"
                data-aos-delay="100"
                variant="h3"
                sx={{ fontWeight: 900, letterSpacing: "-0.03em", fontSize: { xs: "2rem", md: "2.8rem" } }}
              >
                Everything you need to <Box component="span" sx={gradientText}>stay on track</Box>
              </Typography>
              <Typography data-aos="fade-up" data-aos-delay="150" sx={{ color: C.muted, maxWidth: 560 }}>
                Powerful alone, unstoppable together. Every tool is crafted to keep you in flow.
              </Typography>
            </Stack>

            <Box
              sx={{
                display: "grid",
                gap: 3,
                gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" },
              }}
            >
              {features.map((f, i) => (
                <FeatureCard key={f.title} {...f} delay={i * 80} />
              ))}
            </Box>
          </Container>
        </Box>

        {/* ============================== SHOWCASE ============================== */}
        <Box id="showcase" sx={{ py: { xs: 8, md: 12 } }}>
          <Container maxWidth="lg">
            <Box
              sx={{
                display: "grid",
                gap: 6,
                alignItems: "center",
                gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
              }}
            >
              <Stack spacing={3} data-aos="fade-right">
                <Typography
                  variant="h3"
                  sx={{ fontWeight: 900, letterSpacing: "-0.03em", fontSize: { xs: "1.9rem", md: "2.6rem" }, lineHeight: 1.15 }}
                >
                  Organize your life.
                  <br />
                  <Box component="span" sx={gradientText}>Boost your productivity.</Box>
                </Typography>
                <Typography sx={{ color: C.muted, lineHeight: 1.8 }}>
                  In a world full of distractions, NitroTask turns overwhelming to-do lists
                  into a calm, focused plan of attack — one satisfying checkmark at a time.
                </Typography>

                {[
                  "Create tasks with due dates, tags & subtasks",
                  "Smart reminders via email, push & in-app alerts",
                  "Share lists and collaborate in real-time",
                  "Daily insights on habits & completion rates",
                  "Encrypted storage with custom themes",
                ].map((item, i) => (
                  <Stack
                    key={item}
                    direction="row"
                    spacing={1.5}
                    alignItems="center"
                    data-aos="fade-up"
                    data-aos-delay={i * 80}
                  >
                    <CheckCircleRounded sx={{ color: C.cyan, fontSize: "1.4rem", flexShrink: 0 }} />
                    <Typography sx={{ fontWeight: 600, color: "#d7dcec" }}>{item}</Typography>
                  </Stack>
                ))}
              </Stack>

              {/* Image frame */}
              <Box data-aos="fade-left" sx={{ position: "relative" }}>
                <Box
                  sx={{
                    position: "absolute",
                    inset: -30,
                    background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
                    filter: "blur(30px)",
                  }}
                />
                <Box
                  sx={{
                    position: "relative",
                    borderRadius: "28px",
                    overflow: "hidden",
                    border: `1px solid ${C.border}`,
                    height: { xs: 320, md: 460 },
                    backgroundImage: `url(${task3})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    boxShadow: "0 40px 80px -30px rgba(0,0,0,0.7)",
                    transform: "rotate(1.5deg)",
                    transition: "transform .4s ease",
                    "&:hover": { transform: "rotate(0deg) scale(1.02)" },
                  }}
                />
                <FloatingChip
                  icon={<TaskAltRounded />}
                  label="+12 tasks completed today"
                  sx={{ bottom: -18, left: "8%", animationDelay: "0.6s" }}
                />
              </Box>
            </Box>
          </Container>
        </Box>

        {/* ================================ STATS ================================ */}
        <Box id="stats" sx={{ py: { xs: 10, md: 14 } }}>
          <Container maxWidth="lg">
            <Box
              sx={{
                display: "flex",
                flexWrap: "wrap",
                gap: 3,
                justifyContent: "center",
              }}
            >
              <StatCard end={1000000} suffix="+" label="Active Users" delay={0} />
              <StatCard end={25000000} suffix="+" label="Tasks Completed" delay={100} />
              <StatCard end={120} suffix="+" label="Countries" delay={200} />
              <StatCard end={4.9} decimals={1} suffix="★" label="Average Rating" delay={300} />
            </Box>
          </Container>
        </Box>

        {/* ============================= TESTIMONIAL ============================= */}
        <Box sx={{ py: { xs: 6, md: 10 } }}>
          <Container maxWidth="lg">
            <Box data-aos="zoom-in" sx={{ position: "relative" }}>
              <Box
                sx={{
                  borderRadius: "32px",
                  overflow: "hidden",
                  height: { xs: 380, md: 540 },
                  backgroundImage: `url(${task5})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: `1px solid ${C.border}`,
                  boxShadow: "0 40px 90px -30px rgba(0,0,0,0.8)",
                }}
              />
              {/* Overlay gradient */}
              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "32px",
                  background: "linear-gradient(180deg, transparent 40%, rgba(5,7,13,0.92) 100%)",
                }}
              />
              {/* Quote card */}
              <Paper
                elevation={0}
                sx={{
                  position: "absolute",
                  left: { xs: "50%", md: 48 },
                  bottom: { xs: 24, md: 48 },
                  transform: { xs: "translateX(-50%)", md: "none" },
                  width: { xs: "88%", md: 460 },
                  p: 3.5,
                  borderRadius: "22px",
                  background: "rgba(10,15,30,0.65)",
                  backdropFilter: "blur(18px)",
                  border: `1px solid ${C.border}`,
                }}
              >
                <Stack direction="row" spacing={0.5} mb={1.5}>
                  {[...Array(5)].map((_, i) => (
                    <StarRounded key={i} sx={{ color: "#fbbf24", fontSize: "1.2rem" }} />
                  ))}
                </Stack>
                <Typography sx={{ color: "#e6e9f5", lineHeight: 1.7, fontSize: "1.05rem", fontStyle: "italic" }}>
                  “NitroTask transformed how I handle my daily to-do list. It's simple,
                  reliable, and keeps me focused!”
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center" mt={2.5}>
                  <Avatar sx={{ background: "linear-gradient(135deg,#6366f1,#22d3ee)", fontWeight: 800 }}>
                    SK
                  </Avatar>
                  <Box>
                    <Typography sx={{ fontWeight: 800, color: C.text }}>Sarah K.</Typography>
                    <Typography sx={{ color: C.muted, fontSize: "0.85rem" }}>Marketing Manager</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Box>
          </Container>
        </Box>

        {/* =============================== FINAL CTA =============================== */}
        {!user && (
          <Box sx={{ py: { xs: 10, md: 14 } }}>
            <Container maxWidth="md">
              <Box
                data-aos="fade-up"
                sx={{
                  p: { xs: 5, md: 8 },
                  textAlign: "center",
                  borderRadius: "32px",
                  border: "1px solid transparent",
                  background: `linear-gradient(#0a0f1e,#0a0f1e) padding-box,
                               linear-gradient(120deg,#6366f1,#22d3ee,#a855f7) border-box`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <Box
                  sx={{
                    position: "absolute",
                    top: -80,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 400,
                    height: 200,
                    background: "radial-gradient(circle, rgba(99,102,241,0.35), transparent 70%)",
                    filter: "blur(40px)",
                  }}
                />
                <Typography
                  variant="h3"
                  sx={{ fontWeight: 900, letterSpacing: "-0.03em", fontSize: { xs: "1.9rem", md: "2.8rem" }, position: "relative" }}
                >
                  Ready to finish what you start?
                </Typography>
                <Typography sx={{ color: C.muted, mt: 2, mb: 4, position: "relative" }}>
                  Join over a million people who get more done with NitroTask. Free forever, no credit card.
                </Typography>
                <Stack
                  direction={{ xs: "column", sm: "row" }}
                  spacing={2}
                  justifyContent="center"
                  sx={{ position: "relative" }}
                >
                  <Button component={Link} to="/register" startIcon={<RocketLaunchRounded />} sx={primaryBtn}>
                    Create Free Account
                  </Button>
                  <Button component={Link} to="/login" sx={ghostBtn}>
                    Log In
                  </Button>
                </Stack>
              </Box>
            </Container>
          </Box>
        )}

        {/* ================================ FOOTER ================================ */}
        <Box sx={{ py: 5, borderTop: `1px solid ${C.border}` }}>
          <Container maxWidth="lg">
            <Stack
              direction={{ xs: "column", sm: "row" }}
              justifyContent="space-between"
              alignItems="center"
              spacing={2}
            >
              <Typography sx={{ fontWeight: 900, ...gradientText, fontSize: "1.2rem" }}>
                ⚡ NitroTask
              </Typography>
              <Typography sx={{ color: C.muted, fontSize: "0.85rem" }}>
                © {new Date().getFullYear()} NitroTask. Built for people who ship.
              </Typography>
            </Stack>
          </Container>
        </Box>
      </Box>
    </>
  );
}

export default WelcomePage;