import { useState } from 'react';

import { Box, CssBaseline, ThemeProvider } from '@mui/material';
import { Outlet, useLocation, useNavigate } from 'react-router';
import adminTheme from '../../theme/adminTheme';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard Overview',
  users: 'User Management',
  analytics: 'Analytics',
  settings: 'Settings',
};

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const selectedPage = pathname.split('/')[3] || 'dashboard';

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  const handleNavigation = (page: string) => {
    const base = '/projects/admin-dashboard';
    navigate(page === 'dashboard' ? base : `${base}/${page}`);
  };

  const handleMenuClick = () => {
    setMobileOpen(true);
  };

  const pageTitle = pageTitles[selectedPage] ?? 'Dashboard';

  return (
    <ThemeProvider theme={adminTheme}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        {/* Sidebar */}
        <Sidebar
          mobileOpen={mobileOpen}
          selectedPage={selectedPage}
          onClose={handleDrawerClose}
          onNavigate={handleNavigation}
        />

        {/* Main Content */}
        <Box
          component='main'
          sx={{
            flexGrow: 1,
            minWidth: 0,
          }}
        >
          {/* Header */}
          <Header title={pageTitle} onMenuClick={handleMenuClick} />

          {/* Page Content */}
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            <Outlet />
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
