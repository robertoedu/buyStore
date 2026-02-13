import { createTheme } from '@mui/material/styles';

/**
 * Tema técnico profissional buyStore
 * Paleta escura e minimalista para assistência técnica especializada
 */
const theme = createTheme({
  palette: {
    primary: {
      main: '#00d4ff', // Cyan técnico (acento)
      light: '#4ddfff',
      dark: '#00a7cc',
    },
    secondary: {
      main: '#66bb6a', // Verde status OK
      light: '#98ee99',
      dark: '#338a3e',
    },
    tertiary: {
      main: '#ffa726', // Laranja diagnóstico
      light: '#ffd95a',
      dark: '#c77800',
    },
    purple: {
      main: '#8e99a4', // Cinza metálico
      light: '#b8c1cc',
      dark: '#66717d',
    },
    success: {
      main: '#25d366', // Verde WhatsApp
    },
    background: {
      default: '#0a0e27', // Azul escuro técnico
      paper: '#1a1f3a', // Azul card
    },
    text: {
      primary: '#e0e6ed', // Cinza claro
      secondary: '#8e99a4', // Cinza médio
    },
  },
  typography: {
    fontFamily: [
      'Inter',
      'Roboto',
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    monoFamily: ['Roboto Mono', 'Consolas', 'Monaco', 'Courier New', 'monospace'].join(','),
    h1: {
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 700,
      letterSpacing: '-0.01em',
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 600,
    },
    h6: {
      fontWeight: 600,
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '10px 24px',
          fontSize: '1rem',
          transition: 'all 0.3s ease',
        },
        contained: {
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
          '&:hover': {
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default theme;
