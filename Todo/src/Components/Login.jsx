import React, { useState, useContext } from 'react';
import { AuthContext } from './AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import {
  Box,
  Stack,
  Typography,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Alert,
  Paper,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  EmailOutlined as EmailIcon,
  LockOutlined as LockIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  LoginRounded as LoginIcon,
  ArrowBackRounded as ArrowBackIcon,
  BoltRounded as BoltIcon,
} from '@mui/icons-material';

import src1 from '../assets/src1.webp';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      await login({ email, password });
      navigate('/todos'); // Redirect to todos page on success
    } catch (err) {
      setError(err.message || 'Invalid email or password. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 6, sm: 8 },
        px: 2,
        position: 'relative',
        backgroundImage: `linear-gradient(135deg, rgba(5, 7, 13, 0.88) 0%, rgba(13, 21, 39, 0.82) 100%), url(${src1})`,
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Background Ambience Glow */}
      <Box
        sx={{
          position: 'absolute',
          top: '30%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { xs: 300, sm: 500 },
          height: { xs: 300, sm: 500 },
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
          filter: 'blur(50px)',
        }}
      />

      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 440,
          p: { xs: 3.5, sm: 5 },
          borderRadius: '24px',
          background: 'rgba(10, 15, 30, 0.78)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.65)',
          position: 'relative',
          overflow: 'hidden',
          zIndex: 1,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: '10%',
            right: '10%',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #6366f1, #22d3ee, transparent)',
          },
        }}
      >
        {/* Top Back Link */}
        <Box sx={{ mb: 3 }}>
          <Button
            component={Link}
            to="/"
            size="small"
            startIcon={<ArrowBackIcon fontSize="small" />}
            sx={{
              color: '#9aa4bf',
              textTransform: 'none',
              fontSize: '0.85rem',
              fontWeight: 600,
              p: 0,
              '&:hover': { color: '#22d3ee', background: 'transparent' },
            }}
          >
            Back to Home
          </Button>
        </Box>

        {/* Brand Chip & Header */}
        <Stack spacing={1.5} alignItems="center" textAlign="center" mb={4}>
          <Chip
            icon={<BoltIcon sx={{ color: '#22d3ee !important', fontSize: '1.1rem !important' }} />}
            label="NitroTask Workspace"
            sx={{
              fontWeight: 700,
              fontSize: '0.78rem',
              color: '#22d3ee',
              background: 'rgba(34, 211, 238, 0.08)',
              border: '1px solid rgba(34, 211, 238, 0.25)',
              borderRadius: '100px',
              py: 1.8,
              px: 0.8,
            }}
          />

          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#ffffff',
              fontSize: { xs: '1.8rem', sm: '2.1rem' },
            }}
          >
            Welcome Back
          </Typography>

          <Typography sx={{ color: '#9aa4bf', fontSize: '0.92rem' }}>
            Enter your credentials to access your tasks and projects.
          </Typography>
        </Stack>

        {/* Error Alert */}
        {error && (
          <Alert
            severity="error"
            variant="filled"
            sx={{
              mb: 3,
              borderRadius: '12px',
              fontSize: '0.88rem',
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              color: '#fca5a5',
              '& .MuiAlert-icon': { color: '#f87171' },
            }}
          >
            {error}
          </Alert>
        )}

        {/* Login Form */}
        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2.5}>
            {/* Email Field */}
            <Box>
              <Typography
                component="label"
                htmlFor="login-email"
                sx={{
                  display: 'block',
                  color: '#e2e8f0',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  mb: 0.8,
                }}
              >
                Email Address
              </Typography>
              <TextField
                id="login-email"
                fullWidth
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                autoComplete="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon sx={{ color: '#64748b' }} />
                    </InputAdornment>
                  ),
                }}
                sx={inputStyles}
              />
            </Box>

            {/* Password Field */}
            <Box>
              <Typography
                component="label"
                htmlFor="login-password"
                sx={{
                  display: 'block',
                  color: '#e2e8f0',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  mb: 0.8,
                }}
              >
                Password
              </Typography>
              <TextField
                id="login-password"
                fullWidth
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                autoComplete="current-password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: '#64748b' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        size="small"
                        sx={{ color: '#94a3b8' }}
                      >
                        {showPassword ? <VisibilityOffIcon fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={inputStyles}
              />
            </Box>

            {/* Submit Button */}
            <Button
              type="submit"
              fullWidth
              disabled={isSubmitting}
              startIcon={!isSubmitting && <LoginIcon />}
              sx={{
                mt: 1.5,
                py: 1.5,
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '1rem',
                textTransform: 'none',
                color: '#ffffff',
                background: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)',
                boxShadow: '0 10px 25px -5px rgba(99, 102, 241, 0.5)',
                transition: 'all 0.25s ease',
                '&:hover': {
                  background: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 15px 30px -5px rgba(34, 211, 238, 0.5)',
                },
                '&.Mui-disabled': {
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: 'rgba(255, 255, 255, 0.3)',
                },
              }}
            >
              {isSubmitting ? <CircularProgress size={24} sx={{ color: '#22d3ee' }} /> : 'Sign In'}
            </Button>
          </Stack>
        </Box>

        {/* Footer Link */}
        <Stack direction="row" spacing={0.8} justifyContent="center" alignItems="center" mt={4}>
          <Typography sx={{ color: '#9aa4bf', fontSize: '0.9rem' }}>
            Don't have an account?
          </Typography>
          <Typography
            component={Link}
            to="/register"
            sx={{
              color: '#22d3ee',
              fontWeight: 700,
              fontSize: '0.9rem',
              textDecoration: 'none',
              transition: 'color 0.2s',
              '&:hover': {
                color: '#818cf8',
                textDecoration: 'underline',
              },
            }}
          >
            Create one
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
}

// Reusable styling for modern dark inputs
const inputStyles = {
  '& .MuiOutlinedInput-root': {
    color: '#ffffff',
    borderRadius: '12px',
    background: 'rgba(255, 255, 255, 0.04)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    transition: 'all 0.2s ease-in-out',
    '& fieldset': { border: 'none' },
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.06)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 0.07)',
      border: '1px solid #22d3ee',
      boxShadow: '0 0 15px -3px rgba(34, 211, 238, 0.35)',
    },
  },
  '& input::placeholder': {
    color: '#64748b',
    opacity: 1,
  },
};

export default Login;