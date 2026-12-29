import {
  Box,
  Divider,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
} from '@mui/material';

import BarChartIcon from '@mui/icons-material/BarChart';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import SettingsIcon from '@mui/icons-material/Settings';

interface SidebarProps {
  mobileOpen: boolean;
  selectedPage: string;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

const drawerWidth = 260;

const menuItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <DashboardIcon />,
  },
  {
    id: 'users',
    label: 'Users',
    icon: <PeopleIcon />,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChartIcon />,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: <SettingsIcon />,
  },
];

export default function Sidebar({
  mobileOpen,
  selectedPage,
  onClose,
  onNavigate,
}: SidebarProps) {
  const drawerContent = (
    <Box>
      <Toolbar>
        <Typography
          variant='h6'
          color='primary'
          sx={{
            fontWeight: 'bold',
          }}
        >
          AdminPro
        </Typography>
      </Toolbar>

      <Divider />

      <List sx={{ px: 2, py: 2 }}>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.id}
            selected={selectedPage === item.id}
            onClick={() => {
              onNavigate(item.id);
              onClose();
            }}
            sx={{
              borderRadius: 2,
              mb: 1,
              '&:hover': {
                backgroundColor: '#f5f5f5',
              },
              '&.Mui-selected, &.Mui-selected:hover': {
                backgroundColor: '#EEF2FF',
                color: 'primary.dark',
                '& .MuiListItemIcon-root': {
                  color: 'primary.main',
                },
              },
            }}
          >
            <ListItemIcon>{item.icon}</ListItemIcon>

            <ListItemText primary={item.label} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Drawer
        variant='permanent'
        sx={{
          display: { xs: 'none', md: 'block' },
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Mobile Sidebar */}
      <Drawer
        variant='temporary'
        open={mobileOpen}
        onClose={onClose}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
      >
        {drawerContent}
      </Drawer>
    </>
  );
}
