import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useState, useEffect } from 'react';
import { startLogin } from '../../features/auth/services/authService';
import { REMEMBERED_EMAIL_KEY } from '../../constants/constants';
import { Link, useNavigate } from 'react-router';
import logoHome from '../../assets/images/ServiçosExtras-1.png';
import toast from 'react-hot-toast';
import {
  MdLock,
  MdLogin,
  MdPerson,
  MdPersonAdd,
  MdVisibility,
  MdVisibilityOff,
} from 'react-icons/md';

function HomeMobile() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [remember, setRemember] = useState(false);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleCheckboxChange = (event) => {
    setRemember(event.target.checked);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const result = await startLogin({ email, password });

      if (remember === true) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }

      navigate('/verify-code', {
        state: {
          verificationType: result.verificationType,
          email,
        },
      });
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error.message);
      }
    }
  };

  useEffect(() => {
    const storage = localStorage.getItem(REMEMBERED_EMAIL_KEY);

    if (storage !== null) {
      setEmail(storage);
    }
  }, []);

  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        backgroundImage: `
          radial-gradient(circle at 50% 20%, rgba(34, 197, 94, 0.14) 0%, transparent 48%),
          radial-gradient(circle at 50% 62%, rgba(34, 197, 94, 0.12) 0%, rgba(7, 19, 15, 1) 70%)
        `,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        flexDirection: 'column',
        textAlign: 'center',
        justifyContent: 'center',
        gap: 'clamp(16px, 3vh, 32px)',
        px: 2,
        py: 'clamp(16px, 3vh, 32px)',
      }}
    >
      <Box
        component="header"
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          mb: 'clamp(24px, 5vh, 48px)',
        }}
      >
        <Box
          component="img"
          src={logoHome}
          alt="Serviços Extras"
          sx={{
            width: '100%',
            maxWidth: 'clamp(280px, 75vw, 450px)',
            maxHeight: '35vh',
            objectFit: 'contain',
            mixBlendMode: 'lighten',
          }}
        />
      </Box>

      <Box
        component="main"
        sx={{ width: '100%', maxWidth: '400px', px: { xs: 2, sm: 2 } }}
      >
        <Card
          sx={{
            width: '100%',
            p: { xs: 2.5, sm: 3.5 },
            pb: { xs: 6, sm: 6 },
          }}
        >
          <form onSubmit={handleSubmit}>
            <Stack spacing={2}>
              <Typography variant="h4" sx={{ pb: 1 }}>
                Login
              </Typography>
              <TextField
                fullWidth
                type="email"
                name="email"
                placeholder="E-mail"
                required
                value={email}
                onChange={handleEmailChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      <MdPerson size={22} />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                type={isPasswordVisible ? 'text' : 'password'}
                name="password"
                placeholder="Senha"
                required
                value={password}
                onChange={handlePasswordChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      <MdLock size={22} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        edge="end"
                        sx={{ color: 'primary.dark' }}
                      >
                        {isPasswordVisible ? (
                          <MdVisibility />
                        ) : (
                          <MdVisibilityOff />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 0.5,
                }}
              >
                <FormControlLabel
                  sx={{ mr: 0 }}
                  control={
                    <Checkbox
                      checked={remember}
                      onChange={handleCheckboxChange}
                    />
                  }
                  label={
                    <Typography sx={{ fontSize: '0.8125rem' }}>
                      Lembrar de mim
                    </Typography>
                  }
                />
                <Box
                  component={Link}
                  to="/forgot-password"
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'none',
                    fontSize: '0.8125rem',
                  }}
                >
                  Esqueci minha senha
                </Box>
              </Box>
              <Button
                type="submit"
                fullWidth
                startIcon={<MdLogin size={20} />}
                variant="contained"
                sx={{ fontWeight: 'bold' }}
              >
                Entrar
              </Button>
              <Button
                fullWidth
                startIcon={<MdPersonAdd size={20} />}
                variant="outlined"
                sx={{ fontWeight: 'bold' }}
                onClick={() => navigate('/register')}
              >
                Criar conta
              </Button>
            </Stack>
          </form>
        </Card>
      </Box>
      <Box
        component="footer"
        sx={{
          mt: 'clamp(8px, 2.5vh, 24px)',
        }}
      >
        <Box
          component={Link}
          to="/about"
          sx={{
            color: 'primary.main',
            textDecoration: 'none',
            fontSize: '0.9375rem',
          }}
        >
          Conheça a plataforma
        </Box>
      </Box>
    </Box>
  );
}

export default HomeMobile;
