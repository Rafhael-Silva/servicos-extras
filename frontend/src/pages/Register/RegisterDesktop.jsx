import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControl,
  FormControlLabel,
  Stack,
  TextField,
  Typography,
  InputAdornment,
  IconButton,
  FormHelperText,
} from '@mui/material';
import { useNavigate, Link } from 'react-router';
import logoMaos from '../../assets/images/ServiçosExtrasMaos.png';
import { useForm } from 'react-hook-form';
import {
  MdArrowBack,
  MdDateRange,
  MdEmail,
  MdLock,
  MdLockOpen,
  MdPersonAdd,
  MdStore,
  MdVisibility,
  MdVisibilityOff,
} from 'react-icons/md';
import { zodResolver } from '@hookform/resolvers/zod';
import { register as registerUser } from '../../features/auth/services/authService';
import registerSchema from '../../features/auth/schemas/registerSchema';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { MdPerson } from 'react-icons/md';
import MaskedCpfInput from '../../components/form/MaskedCpfInput';
import { FaIdCard } from 'react-icons/fa';
import MaskedCnpjInput from '../../components/form/MaskedCnpjInput';

function RegisterDesktop() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isConfirmPasswordVisible, setIsConfirmPasswordVisible] =
    useState(false);
  const navigate = useNavigate();
  const {
    watch,
    setValue,
    register,
    handleSubmit,
    resetField,
    formState: { errors },
  } = useForm({
    defaultValues: { accountType: '' },
    resolver: zodResolver(registerSchema),
    mode: 'onBlur',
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
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Box
        component="header"
        sx={{
          width: '100%',
          display: 'flex',
          justifyContent: 'center',
          borderBottom: '2px solid',
          borderColor: 'primary.main',
        }}
      >
        <Box
          sx={{
            width: '100%',
            maxWidth: '1000px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { xs: 4, sm: 6 },
          }}
        >
          <Box
            component="img"
            src={logoMaos}
            alt="Sobre a plataforma"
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
            sx={{ fontWeight: 'bold', color: 'white' }}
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
          maxWidth: '1000px',
          px: { xs: 4, sm: 6 },
          mx: 'auto',
          mb: 4,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            py: 2,
          }}
        >
          <Typography variant="h1" color="white">
            Crie sua{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              conta
            </Box>
          </Typography>
        </Box>

        <Card
          sx={{
            width: '100%',
            border: '1px solid',
            borderRadius: 2,
            borderColor: 'primary.main',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
            gap: 2,
            p: 3,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
              alignItems: 'center',
              borderRight: '1px solid',
              borderColor: 'primary.main',
              pr: 3,
            }}
          >
            <Typography
              variant="h4"
              color="white"
              sx={{ textAlign: 'center', mt: 4 }}
            >
              Como você quer usar a plataforma?
            </Typography>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: 2,
              }}
            >
              <Button
                fullWidth
                variant={accountType === 'PERSON' ? 'contained' : 'outlined'}
                onClick={() =>
                  setValue('accountType', 'PERSON', { shouldValidate: true })
                }
                sx={{
                  height: '45px',
                  fontWeight: 'bold',
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2,
                  },
                }}
              >
                Quero trabalhar
              </Button>
              <Button
                fullWidth
                variant={accountType === 'COMPANY' ? 'contained' : 'outlined'}
                onClick={() =>
                  setValue('accountType', 'COMPANY', { shouldValidate: true })
                }
                sx={{
                  height: '45px',
                  fontWeight: 'bold',
                  borderWidth: 2,
                  '&:hover': {
                    borderWidth: 2,
                  },
                }}
              >
                Quero contratar
              </Button>
              {errors.accountType && (
                <FormHelperText error>
                  {errors.accountType?.message}
                </FormHelperText>
              )}
            </Box>
            <Typography variant="body2" color="text.secondary">
              Selecione seu perfil e preencha seus dados
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pl: 3 }}>
            <Box component="form" onSubmit={handleSubmit(onSubmit)}>
              <Stack spacing={1.25}>
                <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      gap: 0.5,
                    }}
                  >
                    <Typography
                      component="label"
                      htmlFor="name"
                      color="white"
                      variant="body2"
                    >
                      Nome completo
                    </Typography>
                    <TextField
                      fullWidth
                      id="name"
                      type="text"
                      name="name"
                      size="small"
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
                  </Box>
                  {(accountType === 'PERSON' || accountType === 'COMPANY') && (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                        gap: 0.5,
                      }}
                    >
                      <>
                        <Typography
                          component="label"
                          htmlFor="email"
                          color="white"
                          variant="body2"
                        >
                          E-mail
                        </Typography>
                        <TextField
                          fullWidth
                          id="email"
                          type="email"
                          name="email"
                          size="small"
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
                      </>
                    </Box>
                  )}
                </Box>

                {!accountType ? (
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                        gap: 0.5,
                      }}
                    >
                      <>
                        <Typography
                          component="label"
                          htmlFor="email"
                          color="white"
                          variant="body2"
                        >
                          E-mail
                        </Typography>
                        <TextField
                          fullWidth
                          id="email"
                          name="email"
                          type="email"
                          size="small"
                          placeholder="exemplo@email.com"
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
                      </>
                    </Box>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                        gap: 0.5,
                      }}
                    >
                      <>
                        <Typography
                          component="label"
                          htmlFor="birthDate"
                          color="white"
                          variant="body2"
                        >
                          Data de nascimento
                        </Typography>
                        <TextField
                          fullWidth
                          id="birthDate"
                          name="birthDate"
                          type="date"
                          size="small"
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
                      </>
                    </Box>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'row',

                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        flex: 1,
                        gap: 0.5,
                      }}
                    >
                      <>
                        <Typography
                          component="label"
                          htmlFor="birthDate"
                          color="white"
                          variant="body2"
                        >
                          Data de nascimento
                        </Typography>
                        <TextField
                          fullWidth
                          id="birthDate"
                          name="birthDate"
                          type="date"
                          size="small"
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
                      </>
                    </Box>
                    {accountType === 'PERSON' ? (
                      <Box
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          flex: 1,
                          gap: 0.5,
                        }}
                      >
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
                            fullWidth
                            id="cpf"
                            name="cpf"
                            type="text"
                            size="small"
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
                      </Box>
                    ) : (
                      accountType === 'COMPANY' && (
                        <Box
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            flex: 1,
                            gap: 0.5,
                          }}
                        >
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
                              name="cnpj"
                              type="text"
                              size="small"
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
                        </Box>
                      )
                    )}
                  </Box>
                )}

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1 }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      gap: 0.5,
                    }}
                  >
                    <>
                      <Typography
                        component="label"
                        htmlFor="password"
                        color="white"
                        variant="body2"
                      >
                        Senha
                      </Typography>
                      <TextField
                        fullWidth
                        id="password"
                        name="password"
                        type={isPasswordVisible ? 'text' : 'password'}
                        size="small"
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
                            <IconButton
                              edge="end"
                              aria-label={
                                isPasswordVisible
                                  ? 'Ocultar senha'
                                  : 'Mostrar senha'
                              }
                              onClick={() =>
                                setIsPasswordVisible(!isPasswordVisible)
                              }
                              sx={{ color: 'primary.dark' }}
                            >
                              {isPasswordVisible ? (
                                <MdVisibility />
                              ) : (
                                <MdVisibilityOff />
                              )}
                            </IconButton>
                          ),
                        }}
                      />
                    </>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      flex: 1,
                      gap: 0.5,
                    }}
                  >
                    <>
                      <Typography
                        component="label"
                        htmlFor="confirmPassword"
                        color="white"
                        variant="body2"
                      >
                        Confirmar senha
                      </Typography>
                      <TextField
                        fullWidth
                        id="confirmPassword"
                        name="confirmPassword"
                        type={isConfirmPasswordVisible ? 'text' : 'password'}
                        size="small"
                        placeholder="Confirmação da senha"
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
                            <IconButton
                              edge="end"
                              aria-label={
                                isConfirmPasswordVisible
                                  ? 'Ocultar senha'
                                  : 'Mostrar senha'
                              }
                              onClick={() =>
                                setIsConfirmPasswordVisible(
                                  !isConfirmPasswordVisible,
                                )
                              }
                              sx={{ color: 'primary.dark' }}
                            >
                              {isConfirmPasswordVisible ? (
                                <MdVisibility />
                              ) : (
                                <MdVisibilityOff />
                              )}
                            </IconButton>
                          ),
                        }}
                      />
                    </>
                  </Box>
                </Box>

                <Box>
                  <FormControl error={!!errors.termsAccepted}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          id="termsAccepted"
                          size="small"
                          {...register('termsAccepted')}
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
                              color: 'primary.dark',
                              textDecoration: 'none',
                            }}
                          >
                            termos de uso{' '}
                          </Box>
                          e a{' '}
                          <Box
                            component={Link}
                            to="/privacy"
                            sx={{
                              color: 'primary.dark',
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
                    variant="contained"
                    type="submit"
                    sx={{ fontWeight: 'bold' }}
                    startIcon={<MdPersonAdd size={20} />}
                  >
                    Criar conta
                  </Button>
                  <Typography variant="body2">
                    Já tem uma conta?{' '}
                    <Box
                      component={Link}
                      to="/home"
                      sx={{ color: 'primary.dark', textDecoration: 'none' }}
                    >
                      Entrar
                    </Box>
                  </Typography>
                </Box>
              </Stack>
            </Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}

export default RegisterDesktop;
