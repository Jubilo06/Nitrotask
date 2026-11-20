import React, { useContext, useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Stack,
  Avatar,
  Container,
  Divider,
  Tooltip
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import AccountCircleRoundedIcon from '@mui/icons-material/AccountCircleRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import LoginRoundedIcon from '@mui/icons-material/LoginRounded';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { AuthContext } from './AuthContext';

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // Mobile menu state
  const [mobileAnchorEl, setMobileAnchorEl] = useState(null);
  const isMobileMenuOpen = Boolean(mobileAnchorEl);

  // Desktop user profile dropdown state
  const [profileAnchorEl, setProfileAnchorEl] = useState(null);
  const isProfileMenuOpen = Boolean(profileAnchorEl);

  const handleMobileMenuOpen = (event) => setMobileAnchorEl(event.currentTarget);
  const handleMobileMenuClose = () => setMobileAnchorEl(null);

  const handleProfileMenuOpen = (event) => setProfileAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setProfileAnchorEl(null);

  const handleNavigate = (path) => {
    handleMobileMenuClose();
    handleProfileMenuClose();
    navigate(path);
  };

  const handleLogout = () => {
    handleMobileMenuClose();
    handleProfileMenuClose();
    logout();
  };

  const isActive = (path) => location.pathname === path;

  const getUserInitial = () => {
    if (user?.name) return user.name.charAt(0).toUpperCase();
    if (user?.email) return user.email.charAt(0).toUpperCase();
    return 'U';
  };

  const getUserDisplayName = () => {
    if (user?.name) return user.name;
    if (user?.email) return user.email.split('@')[0];
    return 'Account';
  };

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        top: 0,
        zIndex: 1100,
        bgcolor: 'rgba(5, 7, 13, 0.8)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        boxShadow: '0 4px 24px rgba(0, 0, 0, 0.4)'
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ height: 72, justifyContent: 'space-between' }}>
          
          {/* --- BRAND LOGO --- */}
          <Stack
            component={RouterLink}
            to="/"
            direction="row"
            alignItems="center"
            spacing={1.5}
            sx={{ textDecoration: 'none' }}
          >
            <Box
              sx={{
                width: 38,
                height: 38,
                borderRadius: '11px',
                background: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 0 16px rgba(99, 102, 241, 0.5)'
              }}
            >
              <BoltRoundedIcon sx={{ color: '#ffffff', fontSize: 24 }} />
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                letterSpacing: '-0.5px',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center'
              }}
            >
              Nitro
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(90deg, #6366f1, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  ml: 0.25
                }}
              >
                Task
              </Box>
            </Typography>
          </Stack>

          {/* --- DESKTOP NAVIGATION --- */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            {/* Primary Nav Links */}
            <Button
              component={RouterLink}
              to="/"
              startIcon={<HomeRoundedIcon sx={{ fontSize: 18 }} />}
              sx={{
                color: isActive('/') ? '#22d3ee' : '#94a3b8',
                bgcolor: isActive('/') ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
                fontWeight: isActive('/') ? 600 : 500,
                textTransform: 'none',
                borderRadius: '10px',
                px: 2,
                py: 0.8,
                fontSize: '0.9rem',
                transition: 'all 0.2s ease',
                '&:hover': {
                  color: '#ffffff',
                  bgcolor: 'rgba(255, 255, 255, 0.05)'
                }
              }}
            >
              Home
            </Button>

            {user && (
              <Button
                component={RouterLink}
                to="/todos"
                startIcon={<DashboardRoundedIcon sx={{ fontSize: 18 }} />}
                sx={{
                  color: isActive('/todos') ? '#22d3ee' : '#94a3b8',
                  bgcolor: isActive('/todos') ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
                  fontWeight: isActive('/todos') ? 600 : 500,
                  textTransform: 'none',
                  borderRadius: '10px',
                  px: 2,
                  py: 0.8,
                  fontSize: '0.9rem',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: '#ffffff',
                    bgcolor: 'rgba(255, 255, 255, 0.05)'
                  }
                }}
              >
                My Tasks
              </Button>
            )}

            <Divider
              orientation="vertical"
              flexItem
              sx={{ mx: 1.5, my: 1.5, borderColor: 'rgba(255, 255, 255, 0.1)' }}
            />

            {/* Auth Action Buttons */}
            {user ? (
              <Stack direction="row" alignItems="center" spacing={1.5}>
                {/* Profile Pill Button */}
                <Button
                  onClick={handleProfileMenuOpen}
                  endIcon={
                    <KeyboardArrowDownRoundedIcon
                      sx={{
                        fontSize: 18,
                        color: '#94a3b8',
                        transform: isProfileMenuOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease'
                      }}
                    />
                  }
                  sx={{
                    bgcolor: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '12px',
                    px: 1.5,
                    py: 0.6,
                    textTransform: 'none',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.08)',
                      borderColor: 'rgba(99, 102, 241, 0.3)'
                    }
                  }}
                >
                  <Stack direction="row" alignItems="center" spacing={1.2}>
                    <Avatar
                      sx={{
                        width: 28,
                        height: 28,
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        background: 'linear-gradient(135deg, #6366f1, #22d3ee)',
                        color: '#ffffff'
                      }}
                    >
                      {getUserInitial()}
                    </Avatar>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#f8fafc',
                        fontWeight: 600,
                        maxWidth: 130,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {getUserDisplayName()}
                    </Typography>
                  </Stack>
                </Button>

                {/* Profile Dropdown Menu */}
                <Menu
                  anchorEl={profileAnchorEl}
                  open={isProfileMenuOpen}
                  onClose={handleProfileMenuClose}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  PaperProps={{
                    sx: {
                      mt: 1.5,
                      minWidth: 200,
                      background: 'rgba(10, 15, 30, 0.95)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '14px',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)',
                      p: 1
                    }
                  }}
                >
                  <MenuItem
                    onClick={() => handleNavigate('/profile')}
                    sx={{
                      borderRadius: '8px',
                      color: '#cbd5e1',
                      py: 1,
                      gap: 1.5,
                      fontSize: '0.9rem',
                      '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.12)', color: '#22d3ee' }
                    }}
                  >
                    <AccountCircleRoundedIcon fontSize="small" />
                    Account Profile
                  </MenuItem>

                  <MenuItem
                    onClick={() => handleNavigate('/todos')}
                    sx={{
                      borderRadius: '8px',
                      color: '#cbd5e1',
                      py: 1,
                      gap: 1.5,
                      fontSize: '0.9rem',
                      '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.12)', color: '#22d3ee' }
                    }}
                  >
                    <DashboardRoundedIcon fontSize="small" />
                    Task Dashboard
                  </MenuItem>

                  <Divider sx={{ my: 0.8, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

                  <MenuItem
                    onClick={handleLogout}
                    sx={{
                      borderRadius: '8px',
                      color: '#ef4444',
                      py: 1,
                      gap: 1.5,
                      fontSize: '0.9rem',
                      '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.12)', color: '#f87171' }
                    }}
                  >
                    <LogoutRoundedIcon fontSize="small" />
                    Sign Out
                  </MenuItem>
                </Menu>
              </Stack>
            ) : (
              <Stack direction="row" spacing={1.5} alignItems="center">
                <Button
                  component={RouterLink}
                  to="/login"
                  startIcon={<LoginRoundedIcon sx={{ fontSize: 18 }} />}
                  sx={{
                    color: '#cbd5e1',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: '10px',
                    px: 2,
                    py: 0.8,
                    fontSize: '0.88rem',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      color: '#ffffff',
                      bgcolor: 'rgba(255, 255, 255, 0.05)'
                    }
                  }}
                >
                  Log In
                </Button>

                <Button
                  component={RouterLink}
                  to="/register"
                  startIcon={<PersonAddAlt1RoundedIcon sx={{ fontSize: 18 }} />}
                  sx={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                    color: '#ffffff',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: '10px',
                    px: 2.2,
                    py: 0.8,
                    fontSize: '0.88rem',
                    boxShadow: '0 4px 14px rgba(99, 102, 241, 0.35)',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)',
                      boxShadow: '0 6px 20px rgba(99, 102, 241, 0.55)',
                      transform: 'translateY(-1px)'
                    }
                  }}
                >
                  Get Started
                </Button>
              </Stack>
            )}
          </Box>

          {/* --- MOBILE HAMBURGER BUTTON --- */}
          <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="medium"
              onClick={handleMobileMenuOpen}
              sx={{
                color: '#cbd5e1',
                bgcolor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '10px',
                p: 1,
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff'
                }
              }}
            >
              {isMobileMenuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
            </IconButton>

            {/* Mobile Frosted Popover Menu */}
            <Menu
              anchorEl={mobileAnchorEl}
              open={isMobileMenuOpen}
              onClose={handleMobileMenuClose}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
              PaperProps={{
                sx: {
                  mt: 1.5,
                  minWidth: 240,
                  background: 'rgba(10, 15, 30, 0.98)',
                  backdropFilter: 'blur(25px)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '16px',
                  boxShadow: '0 20px 50px rgba(0, 0, 0, 0.7)',
                  p: 1.2
                }
              }}
            >
              {/* User identification header if logged in */}
              {user && (
                <Box sx={{ px: 1.5, py: 1.2, mb: 1, bgcolor: 'rgba(255, 255, 255, 0.03)', borderRadius: '10px' }}>
                  <Typography variant="caption" sx={{ color: '#64748b', textTransform: 'uppercase', letterSpacing: 0.5, fontWeight: 700 }}>
                    Signed in as
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#22d3ee', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {getUserDisplayName()}
                  </Typography>
                </Box>
              )}

              <MenuItem
                onClick={() => handleNavigate('/')}
                sx={{
                  borderRadius: '10px',
                  color: isActive('/') ? '#22d3ee' : '#cbd5e1',
                  bgcolor: isActive('/') ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
                  py: 1.2,
                  gap: 1.5,
                  fontWeight: isActive('/') ? 600 : 500,
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff' }
                }}
              >
                <HomeRoundedIcon fontSize="small" />
                Home
              </MenuItem>

              {user ? (
                <>
                  <MenuItem
                    onClick={() => handleNavigate('/todos')}
                    sx={{
                      borderRadius: '10px',
                      color: isActive('/todos') ? '#22d3ee' : '#cbd5e1',
                      bgcolor: isActive('/todos') ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
                      py: 1.2,
                      gap: 1.5,
                      fontWeight: isActive('/todos') ? 600 : 500,
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff' }
                    }}
                  >
                    <DashboardRoundedIcon fontSize="small" />
                    My Tasks
                  </MenuItem>

                  <MenuItem
                    onClick={() => handleNavigate('/profile')}
                    sx={{
                      borderRadius: '10px',
                      color: isActive('/profile') ? '#22d3ee' : '#cbd5e1',
                      bgcolor: isActive('/profile') ? 'rgba(34, 211, 238, 0.08)' : 'transparent',
                      py: 1.2,
                      gap: 1.5,
                      fontWeight: isActive('/profile') ? 600 : 500,
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff' }
                    }}
                  >
                    <AccountCircleRoundedIcon fontSize="small" />
                    Profile
                  </MenuItem>

                  <Divider sx={{ my: 1, borderColor: 'rgba(255, 255, 255, 0.08)' }} />

                  <MenuItem
                    onClick={handleLogout}
                    sx={{
                      borderRadius: '10px',
                      color: '#ef4444',
                      py: 1.2,
                      gap: 1.5,
                      fontWeight: 600,
                      '&:hover': { bgcolor: 'rgba(239, 68, 68, 0.12)', color: '#f87171' }
                    }}
                  >
                    <LogoutRoundedIcon fontSize="small" />
                    Sign Out
                  </MenuItem>
                </>
              ) : (
                <>
                  <MenuItem
                    onClick={() => handleNavigate('/login')}
                    sx={{
                      borderRadius: '10px',
                      color: '#cbd5e1',
                      py: 1.2,
                      gap: 1.5,
                      '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)', color: '#ffffff' }
                    }}
                  >
                    <LoginRoundedIcon fontSize="small" />
                    Log In
                  </MenuItem>

                  <MenuItem
                    onClick={() => handleNavigate('/register')}
                    sx={{
                      borderRadius: '10px',
                      color: '#ffffff',
                      background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.2) 0%, rgba(34, 211, 238, 0.2) 100%)',
                      border: '1px solid rgba(99, 102, 241, 0.3)',
                      py: 1.2,
                      mt: 0.5,
                      gap: 1.5,
                      fontWeight: 600,
                      '&:hover': {
                        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.3) 0%, rgba(34, 211, 238, 0.3) 100%)'
                      }
                    }}
                  >
                    <PersonAddAlt1RoundedIcon fontSize="small" sx={{ color: '#22d3ee' }} />
                    Get Started Free
                  </MenuItem>
                </>
              )}
            </Menu>
          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;