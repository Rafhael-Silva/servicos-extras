import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    background: {
      default: '#07130F',
      paper: '#0F211A',
    },
    field: {
      background: '#FFFFFF',
      text: '#0F211A',
    },
    primary: {
      main: '#22C55E',
      light: '#4ADE80',
      dark: '#16A34A',
      contrastText: '#07130F',
    },
    text: {
      primary: '#F0FDF4',
      secondary: '#86A895',
    },
    divider: '#244438',
    success: {
      main: '#22C55E',
    },
    error: {
      main: '#EF4444',
    },
    warning: {
      main: '#F59E0B',
    },
    info: {
      main: '#38BDF8',
    },
  },
  typography: {
    fontFamily: 'Inter, sans-serif',
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 700,

    body1: {
      fontSize: '1rem',
      lineHeight: 1.3,
    },

    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.3,
    },

    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },

    h2: {
      fontSize: '2rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },

    h3: {
      fontSize: '1.75rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },

    h4: {
      fontSize: '1.5rem',
      fontWeight: 700,
      lineHeight: 1.1,
    },

    h5: {
      fontSize: '1.25rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },

    h6: {
      fontSize: '1.125rem',
      fontWeight: 700,
      lineHeight: 1.2,
    },

    subtitle1: {
      fontSize: '1rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },

    subtitle2: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.3,
    },

    button: {
      fontSize: '0.875rem',
      fontWeight: 500,
      lineHeight: 1.3,
      textTransform: 'none',
    },

    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.3,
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
          backgroundColor: (theme) => theme.palette.primary.main,
          color: (theme) => theme.palette.primary.contrastText,
          '&:hover': {
            backgroundColor: (theme) => theme.palette.primary.dark,
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 8,
          color: theme.palette.field.text,
          backgroundColor: theme.palette.field.background,
          '& input': {
            fontSize: '0.875rem',
            fontFamily: theme.typography.fontFamily,
            padding: '10px 0',
          },
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.divider,
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.primary.main,
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: theme.palette.primary.main,
            borderWidth: 2,
          },
          '& input::placeholder': {
            color: theme.palette.text.secondary,
            opacity: 1,
          },
          '& input:-webkit-autofill, & input:-webkit-autofill:hover, & input:-webkit-autofill:focus, & input:-webkit-autofill:active':
            {
              WebkitBoxShadow: `0 0 0 100px ${theme.palette.field.background} inset !important`,
              WebkitTextFillColor: `${theme.palette.field.text} !important`,
              caretColor: theme.palette.field.text,
              borderRadius: 'inherit',
            },
        }),
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: (theme) => theme.palette.text.secondary,
          '&.Mui-focused': {
            color: (theme) => theme.palette.primary.main,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: `
            0 0 6px rgba(34, 197, 94, 0.35),
            0 0 18px rgba(34, 197, 94, 0.25),
            0 0 38px rgba(34, 197, 94, 0.15)
          `,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 8,
        },
      },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: (theme) => theme.palette.text.secondary,
          '& .MuiSvgIcon-root': {
            fontSize: '1.25rem',
          },
          '&.Mui-checked': {
            color: (theme) => theme.palette.primary.main,
          },
        },
      },
    },
    MuiFormControlLabel: {
      styleOverrides: {
        label: {
          color: (theme) => theme.palette.text.primary,
          fontSize: '0.875rem',
        },
      },
    },
  },
});

export default theme;
