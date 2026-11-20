import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  Stack,
  Typography,
  IconButton,
  Button,
  Chip,
  Divider,
  Tooltip
} from '@mui/material';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import KeyboardArrowUpRoundedIcon from '@mui/icons-material/KeyboardArrowUpRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import FiberManualRecordRoundedIcon from '@mui/icons-material/FiberManualRecordRounded';

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'My Tasks', to: '/todos' },
    { label: 'User Profile', to: '/profile' }
  ];

  const socialLinks = [
    { icon: <GitHubIcon fontSize="small" />, url: 'https://github.com/jubilo06', tooltip: 'GitHub' },
    { icon: <LinkedInIcon fontSize="small" />, url: 'https://linkedin.com', tooltip: 'LinkedIn' },
    { icon: <TwitterIcon fontSize="small" />, url: 'https://x.com', tooltip: 'Twitter / X' },
    { icon: <EmailRoundedIcon fontSize="small" />, url: 'mailto:temmyabbey80@gmail.com', tooltip: 'Contact Support' }
  ];

  return (
    <Box
      component="footer"
      sx={{
    position: 'relative',
    width: '100%',
    mt: 'auto',
    pt: { xs: 6, md: 8 },
    pb: 4,
    background: 'linear-gradient(180deg, rgba(5, 7, 13, 0.95) 0%, #05070d 100%)',
    backdropFilter: 'blur(20px)',
    borderTop: '1px solid rgba(255, 255, 255, 0.08)',
    overflow: 'hidden',
    zIndex: 10,
    '&::before': {
      content: '""',
      position: 'absolute',
      top: 0,
      left: '10%',
      right: '10%',
      height: '1px',
      background: 'linear-gradient(90deg, transparent, #6366f1, #22d3ee, transparent)',
      opacity: 0.8
    }
  }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={{ xs: 4, md: 6 }} sx={{ pb: { xs: 5, md: 6 } }}>
          {/* Brand Info & Status */}
          <Grid item xs={12} md={5}>
            <Stack spacing={2.5}>
              <Stack
                component={RouterLink}
                to="/"
                direction="row"
                alignItems="center"
                spacing={1.5}
                sx={{ textDecoration: 'none', width: 'fit-content' }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 0 20px rgba(99, 102, 241, 0.45)'
                  }}
                >
                  <BoltRoundedIcon sx={{ color: '#fff', fontSize: 24 }} />
                </Box>
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 800,
                    letterSpacing: '-0.5px',
                    color: '#fff',
                    display: 'flex',
                    gap: 0.5
                  }}
                >
                  Nitro
                  <Box
                    component="span"
                    sx={{
                      background: 'linear-gradient(90deg, #6366f1, #22d3ee)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}
                  >
                    Task
                  </Box>
                </Typography>
              </Stack>

              <Typography
                variant="body2"
                sx={{
                  color: '#94a3b8',
                  maxWidth: 380,
                  lineHeight: 1.7,
                  fontSize: '0.9rem'
                }}
              >
                High-velocity task orchestration and team meeting synchronizer. 
                Engineered for teams and individuals seeking frictionless daily productivity.
              </Typography>

              {/* Live Operational Status Badge */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.2,
                  px: 1.75,
                  py: 0.6,
                  borderRadius: '100px',
                  bgcolor: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.25)',
                  width: 'fit-content'
                }}
              >
                <FiberManualRecordRoundedIcon
                  sx={{
                    color: '#10b981',
                    fontSize: 10,
                    animation: 'pulseGlow 2s infinite ease-in-out',
                    '@keyframes pulseGlow': {
                      '0%, 100%': { opacity: 1, transform: 'scale(1)' },
                      '50%': { opacity: 0.4, transform: 'scale(0.8)' }
                    }
                  }}
                />
                <Typography
                  variant="caption"
                  sx={{
                    color: '#10b981',
                    fontWeight: 600,
                    letterSpacing: '0.3px',
                    fontSize: '0.78rem'
                  }}
                >
                  All Systems Operational
                </Typography>
              </Box>
            </Stack>
          </Grid>

          {/* Quick Navigation Links */}
          <Grid item xs={6} md={3}>
            <Typography
              variant="subtitle2"
              sx={{
                color: '#f8fafc',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontSize: '0.78rem',
                mb: 2.5
              }}
            >
              Navigation
            </Typography>
            <Stack spacing={1.5}>
              {navLinks.map((item) => (
                <Typography
                  key={item.label}
                  component={RouterLink}
                  to={item.to}
                  sx={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    transition: 'all 0.2s ease',
                    width: 'fit-content',
                    '&:hover': {
                      color: '#22d3ee',
                      transform: 'translateX(4px)'
                    }
                  }}
                >
                  {item.label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Legal / Policies */}
          <Grid item xs={6} md={2}>
            <Typography
              variant="subtitle2"
              sx={{
                color: '#f8fafc',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontSize: '0.78rem',
                mb: 2.5
              }}
            >
              Security
            </Typography>
            <Stack spacing={1.5}>
              {['Privacy Policy', 'Terms of Service', 'Security & WAT'].map((label) => (
                <Typography
                  key={label}
                  component="a"
                  href="#privacy"
                  onClick={(e) => e.preventDefault()}
                  sx={{
                    color: '#94a3b8',
                    textDecoration: 'none',
                    fontSize: '0.88rem',
                    transition: 'all 0.2s ease',
                    width: 'fit-content',
                    '&:hover': {
                      color: '#22d3ee',
                      transform: 'translateX(4px)'
                    }
                  }}
                >
                  {label}
                </Typography>
              ))}
            </Stack>
          </Grid>

          {/* Connect & Back to top */}
          <Grid item xs={12} md={2}>
            <Stack spacing={2.5} alignItems={{ xs: 'flex-start', md: 'flex-end' }}>
              <Typography
                variant="subtitle2"
                sx={{
                  color: '#f8fafc',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  fontSize: '0.78rem'
                }}
              >
                Stay Connected
              </Typography>

              {/* Social icons */}
              <Stack direction="row" spacing={1}>
                {socialLinks.map((item, idx) => (
                  <Tooltip title={item.tooltip} key={idx} arrow>
                    <IconButton
                      component="a"
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      sx={{
                        color: '#94a3b8',
                        bgcolor: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          color: '#22d3ee',
                          bgcolor: 'rgba(34, 211, 238, 0.1)',
                          borderColor: 'rgba(34, 211, 238, 0.3)',
                          transform: 'translateY(-2px)'
                        }
                      }}
                    >
                      {item.icon}
                    </IconButton>
                  </Tooltip>
                ))}
              </Stack>

              {/* Back to top button */}
              <Button
                onClick={scrollToTop}
                variant="outlined"
                size="small"
                endIcon={<KeyboardArrowUpRoundedIcon />}
                sx={{
                  color: '#cbd5e1',
                  borderColor: 'rgba(255, 255, 255, 0.12)',
                  borderRadius: '10px',
                  textTransform: 'none',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  px: 1.8,
                  py: 0.6,
                  bgcolor: 'rgba(10, 15, 30, 0.5)',
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: '#6366f1',
                    bgcolor: 'rgba(99, 102, 241, 0.1)',
                    color: '#fff',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Back to Top
              </Button>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.07)' }} />

        {/* Bottom Credits Bar */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
          sx={{ pt: 3.5 }}
        >
          <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.82rem' }}>
            &copy; {currentYear} <strong style={{ color: '#cbd5e1' }}>NitroTask</strong>. All rights reserved.
          </Typography>

          <Stack direction="row" alignItems="center" spacing={0.75}>
            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.82rem' }}>
              Crafted with
            </Typography>
            <FavoriteRoundedIcon sx={{ fontSize: 13, color: '#ef4444' }} />
            <Typography variant="caption" sx={{ color: '#64748b', fontSize: '0.82rem' }}>
              by{' '}
              <Box
                component="span"
                sx={{
                  color: '#cbd5e1',
                  fontWeight: 600,
                  background: 'linear-gradient(90deg, #6366f1, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
              >
                Temiloluwa Amusan
              </Box>
            </Typography>
          </Stack>

          <Chip
            label="v2.4.0 • Enterprise"
            size="small"
            sx={{
              height: 22,
              fontSize: '0.7rem',
              color: '#818cf8',
              bgcolor: 'rgba(99, 102, 241, 0.08)',
              border: '1px solid rgba(99, 102, 241, 0.2)',
              fontWeight: 600
            }}
          />
        </Stack>
      </Container>
    </Box>
  );
}

export default Footer;