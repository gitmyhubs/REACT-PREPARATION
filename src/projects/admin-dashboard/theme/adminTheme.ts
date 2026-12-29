import { createTheme } from '@mui/material/styles';

const adminTheme = createTheme({
  palette: {
    mode: 'light',

    primary: {
      main: '#4F46E5',
      dark: '#4338CA',
      light: '#818CF8',
      contrastText: '#FFFFFF',
    },

    secondary: {
      main: '#6366F1',
    },

    background: {
      default: '#F7F8FC',
      paper: '#FFFFFF',
    },

    text: {
      primary: '#0F172A',
      secondary: '#475569',
    },

    divider: '#E2E8F0',
  },

  typography: {
    fontFamily:
      "'Inter', ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif",
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 10,
          fontWeight: 600,
        },
      },
    },

    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid #E2E8F0',
        },
      },
    },

    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: '#0F172A',
          backgroundImage: 'none',
          borderBottom: '1px solid #E2E8F0',
        },
      },
    },
  },
});

export default adminTheme;
