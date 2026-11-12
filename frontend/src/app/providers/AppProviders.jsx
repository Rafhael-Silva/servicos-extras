import SessionProvider from './SessionProvider';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from '@mui/material/styles';
import theme from '../theme/theme';

function AppProviders({ children }) {
  return (
    <>
      <ThemeProvider theme={theme}>
        <SessionProvider>
          {children}
        </SessionProvider>
      </ThemeProvider>

      <Toaster position="top-right" />
    </>
  );
}

export default AppProviders;
