import { useState } from 'react';

import { Box, CssBaseline, ThemeProvider, Typography } from '@mui/material';

import adminTheme from '../../theme/adminTheme';
import Header from '../layout/Header';
import Sidebar from '../layout/Sidebar';
import UserManagement from '../users/UserManagement';
const pageTitles: Record<string, string> = {
  dashboard: 'Dashboard Overview',
  users: 'User Management',
  analytics: 'Analytics',
  settings: 'Settings',
};

export default function AdminLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [selectedPage, setSelectedPage] = useState('dashboard');

  const handleDrawerClose = () => {
    setMobileOpen(false);
  };

  const handleNavigation = (page: string) => {
    setSelectedPage(page);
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
          {/* Page Content */}
          <Box sx={{ p: { xs: 2, sm: 3 } }}>
            {selectedPage === 'users' ? (
              <UserManagement />
            ) : (
              <>
                <Typography
                  variant='h5'
                  sx={{
                    fontWeight: 'bold',
                    mb: 1,
                  }}
                >
                  {pageTitle}
                </Typography>

                <Typography color='text.secondary'>
                  Welcome to the {pageTitle} page.
                </Typography>
              </>
            )}
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}
