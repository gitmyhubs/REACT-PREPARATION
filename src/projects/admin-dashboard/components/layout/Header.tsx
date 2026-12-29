import {
  AppBar,
  Avatar,
  Box,
  IconButton,
  Toolbar,
  Typography,
} from '@mui/material';

import HomeIcon from '@mui/icons-material/Home';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { Button } from '@mui/material';
import { Link } from 'react-router';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

export default function Header({ title, onMenuClick }: HeaderProps) {
  return (
    <AppBar position='static' color='inherit' elevation={1}>
      <Toolbar>
        {/* Mobile Menu Button */}
        <IconButton
          edge='start'
          color='inherit'
          onClick={onMenuClick}
          sx={{
            mr: 2,
            display: { xs: 'inline-flex', md: 'none' },
          }}
        >
          <MenuIcon />
        </IconButton>

        {/* Page Title */}
        <Typography
          variant='h6'
          sx={{
            fontWeight: 'bold',
            flexGrow: 1,
          }}
        >
          {title}
        </Typography>

        {/* Back to main site */}
        <Button
          component={Link}
          to='/'
          variant='outlined'
          startIcon={<HomeIcon />}
          aria-label='Back to Home'
          sx={{
            mr: 1,
            borderRadius: 2,
            textTransform: 'none',
            fontWeight: 600,
            minWidth: { xs: 40, sm: 'auto' },
            '& .MuiButton-startIcon': {
              mx: { xs: 0, sm: undefined },
              mr: { sm: 1 },
            },
            '&:hover': { backgroundColor: 'primary.light' },
          }}
        >
          <Box component='span' sx={{ display: { xs: 'none', sm: 'inline' } }}>
            Back to Home
          </Box>
        </Button>
        {/* Notifications */}
        <IconButton
          color='primary'
          sx={{ '&:hover': { bgcolor: 'primary.light' } }}
        >
          <NotificationsIcon />
        </IconButton>

        {/* Admin Profile */}
        <Box sx={{ ml: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>A</Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
