import {
  Box,
  Card,
  Grid,
  Stack,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Button,
  Checkbox,
  FormControlLabel,
} from '@mui/material';
import { Link, useNavigate } from 'react-router';
import { useState, useEffect } from 'react';
import logoHome from '../../assets/images/ServiçosExtras-1.png';
import { startLogin } from '../../features/auth/services/authService';
import { REMEMBERED_EMAIL_KEY } from '../../constants/constants';
import toast from 'react-hot-toast';
import {
  MdPerson,
  MdLock,
  MdVisibilityOff,
  MdVisibility,
  MdPersonAdd,
  MdLogin,
} from 'react-icons/md';

function HomeDesktop() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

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
      component="main"
      sx={{
        backgroundColor: 'background.default',
        backgroundImage: `
          radial-gradient(circle at 72% 50%, rgba(34, 197, 94, 0.14) 0%, transparent 45%),
          radial-gradient(circle at 28% 50%, rgba(34, 197, 94, 0.16) 0%, rgba(7, 19, 15, 1) 60%)
        `,
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: { xs: 4, md: 2 },
        px: { xs: 2, sm: 4 },
      }}
    >
      <Grid
        container
        justifyContent="center"
        alignItems="center"
        spacing={{ xs: 2, md: 4 }}
        sx={{ maxWidth: '1400px', mx: 'auto', width: '100%' }}
      >
        <Grid item xs={12} md={6} lg={7}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
            }}
          >
            <Box
              component="img"
              src={logoHome}
              alt="Serviços Extras"
              sx={{
                width: '100%',
                maxWidth: {
                  xs: 'clamp(300px, 60vw, 520px)',
                  md: 'clamp(400px, 48vw, 850px)',
                },
                maxHeight: { xs: '35vh', md: '60vh' },
                objectFit: 'contain',
              }}
            />
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                maxWidth: '480px',
                mt: { xs: 2, md: 3 },
                px: 1,
              }}
            >
              Uma plataforma que conecta candidatos e recrutadores a
              oportunidades de serviços extras.
              <br />
              <Box
                component={Link}
                to="/about"
                sx={{ color: 'primary.main', textDecoration: 'none' }}
              >
                Saiba mais
              </Box>
            </Typography>
          </Box>
        </Grid>

        <Grid
          item
          xs={12}
          md={6}
          lg={5}
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Card
            sx={{
              width: '100%',
              maxWidth: { xs: '440px', md: '400px' },
              p: { xs: 2, sm: 4 },
              pb: { xs: 5, md: 4 },
              ml: { xs: 0, lg: -7 },
            }}
          >
            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <Typography
                  variant="h4"
                  align="center"
                  sx={{
                    pb: { xs: 1, md: 2 },
                  }}
                >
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
                          onClick={() =>
                            setIsPasswordVisible(!isPasswordVisible)
                          }
                          edge="end"
                          sx={{ color: 'primary.dark' }}
                        >
                          {isPasswordVisible ? (
                            <MdVisibilityOff />
                          ) : (
                            <MdVisibility />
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
                    gap: 1,
                  }}
                >
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={remember}
                        onChange={handleCheckboxChange}
                      />
                    }
                    label="Lembrar de mim"
                  />
                  <Box
                    component={Link}
                    to="/forgot-password"
                    sx={{
                      color: 'primary.main',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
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
        </Grid>
      </Grid>
    </Box>
  );
}

export default HomeDesktop;
