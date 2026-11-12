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
      await startLogin({ email, password });

      if (remember === true) {
        localStorage.setItem(REMEMBERED_EMAIL_KEY, email);
      } else {
        localStorage.removeItem(REMEMBERED_EMAIL_KEY);
      }

      navigate('/verify-code');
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
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        py: { xs: 4, md: 2 },
        px: { xs: 2, md: 4 },
      }}
    >
      <Grid
        container
        wrap="nowrap"
        justifyContent="center"
        alignItems="center"
        spacing={{ xs: 2, md: 4 }}
        sx={{ maxWidth: '1400px', mx: 'auto' }}
      >
        <Grid item xs={6} lg={7}>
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
                maxWidth: 'clamp(260px, 45vw, 850px)',
                maxHeight: '50vh',
                objectFit: 'contain',
              }}
            />
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                maxWidth: '480px',
                mt: { xs: 1, md: -2 },
                px: 1,
              }}
            >
              Uma plataforma que conecta candidatos e recrutadores a
              oportunidades de serviços extras.
              <br />
              <Box component={Link} to="/about" sx={{ color: 'primary.main' }}>
                Saiba mais
              </Box>
            </Typography>
          </Box>
        </Grid>

        <Grid
          item
          xs={6}
          lg={5}
          sx={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <Card
            sx={{
              width: '100%',
              maxWidth: '400px',
              p: { xs: 2, sm: 3, md: 4 },
              ml: { md: -7 },
            }}
          >
            <form onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <Typography
                  variant="h2"
                  align="center"
                  sx={{
                    pb: { xs: 1, md: 2 },
                    fontSize: { xs: '1.75rem', md: '2rem' },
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
                    label="Lembra de mim"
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
                <Button type="submit" fullWidth variant="contained">
                  Entrar
                </Button>
                <Button
                  fullWidth
                  variant="contained"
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
