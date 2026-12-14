import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router';
import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { zodResolver } from '@hookform/resolvers/zod';
import { register as registerUser } from '../../features/auth/services/authService';
import registerSchema from '../../features/auth/schemas/registerSchema';
import MaskedCpfInput from '../../components/form/MaskedCpfInput';
import MaskedCnpjInput from '../../components/form/MaskedCnpjInput';
import logoMaos from '../../assets/images/ServiçosExtrasMaos.png';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';
import {
  MdArrowBack,
  MdDateRange,
  MdEmail,
  MdLock,
  MdLockOpen,
  MdPerson,
  MdPersonAdd,
  MdStore,
  MdVisibility,
  MdVisibilityOff,
} from 'react-icons/md';
import { FaIdCard } from 'react-icons/fa';

function RegisterMobile() {
  const navigate = useNavigate();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const {
    register,
    handleSubmit,
    watch,
    resetField,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
    defaultValues: { accountType: '' },
  });

  const accountType = watch('accountType');

  useEffect(() => {
    if (accountType === 'PERSON') {
      resetField('cnpj');
    }
    if (accountType === 'COMPANY') {
      resetField('cpf');
    }
  }, [accountType, resetField]);

  const onSubmit = async (data) => {
    try {
      await registerUser(data);

      navigate('/verify-code');
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error.message);
      }
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        minHeight: '100dvh',
        width: '100%',
        overflowX: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Box
        component="header"
        sx={{
          display: 'flex',
          width: '100%',
          justifyContent: 'center',
          borderBottom: '2px solid',
          borderColor: 'primary.main',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            width: '100%',
            maxWidth: '750px',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxSizing: 'border-box',
            px: { xs: 4, sm: 6 },
            py: 0.75,
          }}
        >
          <Box
            component="img"
            src={logoMaos}
            alt="Serviços Extras"
            sx={{
              width: 'auto',
              height: '60px',
              flexShrink: 0,
              objectFit: 'contain',
              mixBlendMode: 'lighten',
            }}
          />
          <Button
            variant="outlined"
            sx={{
              fontWeight: 'bold',
              color: 'white',
              flexShrink: 0,
            }}
            startIcon={<MdArrowBack size={20} color="#22C55E" />}
            onClick={() => navigate('/home')}
          >
            Voltar
          </Button>
        </Box>
      </Box>

      <Box
        component="main"
        sx={{
          width: '100%',
          maxWidth: '750px',
          mx: 'auto',
          px: { xs: 4, sm: 6 },
          py: 4,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 2,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <Typography
            variant="h2"
            sx={{
              color: 'white',
              lineHeight: 1.2,
              mb: -0.4,
            }}
          >
            Crie sua{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              conta
            </Box>
          </Typography>
          <Box
            sx={{
              width: '100%',
              maxWidth: '230px',
              border: '1px solid',
              borderColor: 'primary.main',
            }}
          />
          <Typography
            sx={{
              m: 0,
              fontSize: '0.9rem',
              color: 'text.secondary',
            }}
          >
            Selecione seu perfil e preencha seus dados
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
          <Box
            sx={{
              width: '100%',
              border: '1px solid',
              borderRadius: 3,
              borderColor: 'primary.dark',
              display: 'flex',
              alignItems: 'center',
              gap: 0.5,
              p: 0.5,
              boxSizing: 'border-box',
              mt: 1,
            }}
          >
            <Button
              fullWidth
              variant={accountType === 'PERSON' ? 'contained' : 'text'}
              onClick={() =>
                setValue('accountType', 'PERSON', { shouldValidate: true })
              }
              sx={{
                borderRadius: 3,
                fontWeight: 'bold',
                whiteSpace: 'nowrap',
              }}
            >
              Quero Trabalhar
            </Button>
            <Button
              fullWidth
              variant={accountType === 'COMPANY' ? 'contained' : 'text'}
              onClick={() =>
                setValue('accountType', 'COMPANY', { shouldValidate: true })
              }
              sx={{
                borderRadius: 3,
                fontWeight: 'bold',
                whiteSpace: 'nowrap',
              }}
            >
              Quero Contratar
            </Button>
          </Box>
          {errors.accountType && (
            <FormHelperText error>{errors.accountType?.message}</FormHelperText>
          )}
        </Box>

        <Card
          sx={{
            width: '100%',
            boxSizing: 'border-box',
            p: { xs: 2, sm: 3 },
            border: 1,
            borderColor: 'primary.main',
          }}
        >
          <Box component="form" onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing={1.25}>
              <Typography
                component="label"
                htmlFor="name"
                color="white"
                variant="body2"
              >
                Nome completo
              </Typography>
              <TextField
                id="name"
                fullWidth
                size="small"
                type="text"
                name="name"
                placeholder="Nome completo"
                required
                {...register('name')}
                error={!!errors.name}
                helperText={errors.name?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      <MdPerson size={20} color="#22C55E" />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography
                component="label"
                htmlFor="email"
                color="white"
                variant="body2"
              >
                E-mail
              </Typography>
              <TextField
                id="email"
                fullWidth
                type="email"
                name="email"
                placeholder="email@exemplo.com"
                required
                {...register('email')}
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      <MdEmail size={20} color="#22C55E" />
                    </InputAdornment>
                  ),
                }}
              />

              <Typography
                component="label"
                htmlFor="birthDate"
                color="white"
                variant="body2"
              >
                Data de nascimento
              </Typography>
              <TextField
                id="birthDate"
                fullWidth
                type="date"
                name="birthDate"
                required
                {...register('birthDate')}
                error={!!errors.birthDate}
                helperText={errors.birthDate?.message}
                sx={{
                  '& input::-webkit-calendar-picker-indicator': {
                    marginRight: '12px',
                    cursor: 'pointer',
                    display: 'none',
                  },
                  '& input:required:invalid::-webkit-datetime-edit': {
                    color: '#9e9e9e',
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      <MdDateRange size={20} color="#22C55E" />
                    </InputAdornment>
                  ),
                }}
              />
              {accountType === 'PERSON' && (
                <>
                  <Typography
                    component="label"
                    htmlFor="cpf"
                    color="white"
                    variant="body2"
                  >
                    CPF
                  </Typography>
                  <TextField
                    id="cpf"
                    type="text"
                    fullWidth
                    name="cpf"
                    placeholder="000.000.000-00"
                    {...register('cpf')}
                    error={!!errors.cpf}
                    helperText={errors.cpf?.message}
                    InputProps={{
                      inputComponent: MaskedCpfInput,
                      inputMode: 'numeric',
                      startAdornment: (
                        <InputAdornment
                          position="start"
                          sx={{ color: 'primary.dark' }}
                        >
                          <FaIdCard size={19} color="#22C55E" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </>
              )}

              {accountType === 'COMPANY' && (
                <>
                  <Typography
                    component="label"
                    htmlFor="cnpj"
                    color="white"
                    variant="body2"
                  >
                    CNPJ
                  </Typography>
                  <TextField
                    fullWidth
                    id="cnpj"
                    type="text"
                    name="cnpj"
                    placeholder="00.000.000/0000-00"
                    {...register('cnpj')}
                    error={!!errors.cnpj}
                    helperText={errors.cnpj?.message}
                    InputProps={{
                      inputComponent: MaskedCnpjInput,
                      inputMode: 'numeric',
                      startAdornment: (
                        <InputAdornment
                          position="start"
                          sx={{ color: 'primary.dark' }}
                        >
                          <MdStore size={21} color="#22C55E" />
                        </InputAdornment>
                      ),
                    }}
                  />
                </>
              )}

              <Typography
                component="label"
                htmlFor="password"
                color="white"
                variant="body2"
              >
                Senha
              </Typography>
              <TextField
                id="password"
                fullWidth
                type={isPasswordVisible ? 'text' : 'password'}
                name="password"
                placeholder="Senha"
                required
                {...register('password')}
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      {isPasswordVisible ? (
                        <MdLockOpen size={20} color="#22C55E" />
                      ) : (
                        <MdLock size={20} color="#22C55E" />
                      )}
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                        aria-label={
                          isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'
                        }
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

              <Typography
                component="label"
                htmlFor="confirmPassword"
                color="white"
                variant="body2"
              >
                Confirmar senha
              </Typography>
              <TextField
                id="confirmPassword"
                fullWidth
                name="confirmPassword"
                type={isConfirmPasswordVisible ? 'text' : 'password'}
                placeholder="Confirmação da Senha"
                required
                {...register('confirmPassword')}
                error={!!errors.confirmPassword}
                helperText={errors.confirmPassword?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment
                      position="start"
                      sx={{ color: 'primary.dark' }}
                    >
                      {isConfirmPasswordVisible ? (
                        <MdLockOpen size={20} color="#22C55E" />
                      ) : (
                        <MdLock size={20} color="#22C55E" />
                      )}
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() =>
                          setIsConfirmPasswordVisible(!isConfirmPasswordVisible)
                        }
                        aria-label={
                          isConfirmPasswordVisible
                            ? 'Ocultar senha'
                            : 'Mostrar senha'
                        }
                        edge="end"
                        sx={{ color: 'primary.dark' }}
                      >
                        {isConfirmPasswordVisible ? (
                          <MdVisibility />
                        ) : (
                          <MdVisibilityOff />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Box sx={{ py: 1 }}>
                <FormControl error={!!errors.termsAccepted}>
                  <FormControlLabel
                    control={
                      <Checkbox
                        id="termsAccepted"
                        {...register('termsAccepted')}
                        size="small"
                      />
                    }
                    label={
                      <Typography
                        color="white"
                        sx={{ fontSize: '0.8125rem', lineHeight: 1.4 }}
                      >
                        Aceito os{' '}
                        <Box
                          component={Link}
                          to="/terms"
                          sx={{
                            color: 'primary.main',
                            textDecoration: 'none',
                          }}
                        >
                          Termos de uso{' '}
                        </Box>
                        e a{' '}
                        <Box
                          component={Link}
                          to="/privacy"
                          sx={{
                            color: 'primary.main',
                            textDecoration: 'none',
                          }}
                        >
                          Política de Privacidade
                        </Box>
                      </Typography>
                    }
                    sx={{ alignItems: 'center', mx: 0 }}
                  />
                  {errors.termsAccepted && (
                    <FormHelperText>
                      {errors.termsAccepted?.message}
                    </FormHelperText>
                  )}
                </FormControl>
              </Box>

              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <Button
                  fullWidth
                  type="submit"
                  variant="contained"
                  startIcon={<MdPersonAdd size={20} />}
                  sx={{ fontWeight: 'bold', minHeight: '46px' }}
                >
                  Criar conta
                </Button>
                <Typography variant="body2">
                  Já tem uma conta?{' '}
                  <Box
                    component={Link}
                    to="/home"
                    sx={{ color: 'primary.main', textDecoration: 'none' }}
                  >
                    Entrar
                  </Box>
                </Typography>
              </Box>
            </Stack>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}

export default RegisterMobile;
