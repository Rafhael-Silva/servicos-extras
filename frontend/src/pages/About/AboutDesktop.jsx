import { useNavigate } from 'react-router';
import { Box, Button, Card, Grid, Typography } from '@mui/material';
import logoMaos from '../../assets/images/ServiçosExtrasMaos.png';
import {
  MdArrowBack,
  MdBusinessCenter,
  MdFolderCopy,
  MdLogin,
  MdOutlinePeopleAlt,
  MdPersonAdd,
  MdVerifiedUser,
} from 'react-icons/md';
import { FaHandshake, FaSearch } from 'react-icons/fa';

function AboutDesktop() {
  const navigate = useNavigate();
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
            maxWidth: '1150px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { xs: 2, sm: 4 },
          }}
        >
          <Box
            component="img"
            src={logoMaos}
            alt="Sobre a plataforma"
            sx={{
              width: 'auto',
              height: { xs: '45px', md: '60px' },
              flexShrink: 0,
              objectFit: 'contain',
              mixBlendMode: 'lighten',
            }}
          />
          <Button
            variant="outlined"
            sx={{ fontWeight: 'bold', color: 'white' }}
            startIcon={<MdArrowBack color="#22C55E" size={18} />}
            onClick={() => navigate('/home')}
          >
            Voltar
          </Button>
        </Box>
      </Box>

      <Box
        component="main"
        sx={{ width: '100%', maxWidth: '1150px', px: { xs: 2, sm: 4 }, pb: 8 }}
      >
        <Box
          sx={{
            width: '60px',
            height: '6px',
            backgroundColor: 'primary.main',
            borderRadius: '4px',
            mx: 'auto',
            mt: 4,
            mb: 4,
          }}
        />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'center',
            alignItems: 'center',
            gap: 2,
            mb: 4,
          }}
        >
          <Typography variant="h1" sx={{ color: 'white' }}>
            Conectando pessoas e{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              oportunidades.
            </Box>
          </Typography>

          <Typography variant="body1" sx={{ color: 'white' }}>
            O Serviços Extras é uma plataforma desenvolvida para transformar a
            maneira como pessoas e empresas encontram oportunidades e
            estabelecem conexões profissionais. Nosso objetivo é aproximar quem
            possui habilidades e disponibilidade para trabalhar de quem precisa
            de profissionais para atender demandas específicas, criando um
            ambiente digital que facilita esse encontro. Mais do que conectar
            pessoas, a plataforma busca oferecer uma experiência integrada, na
            qual diferentes etapas da contratação de serviços pontuais possam
            acontecer de maneira organizada e acessível. Dessa forma, a
            plataforma contribui para ampliar as possibilidades de renda extra e
            facilitar o acesso das empresas à mão de obra necessária para suas
            atividades.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                p: 3,
                border: 1,
                borderColor: 'primary.main',
              }}
            >
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box
                  sx={{
                    pr: 2,
                    borderRight: '2px solid',
                    borderColor: 'primary.main',
                    alignSelf: 'flex-start',
                  }}
                >
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: 'rgba(42, 243, 115, 0.23)',
                      display: 'flex',
                      alignItems: 'start',
                      alignSelf: 'flex-start',
                    }}
                  >
                    <MdOutlinePeopleAlt color="#22C55E" size={50} />
                  </Box>
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ mb: 1 }}>
                    Para quem quer Trabalhar
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Encontre diárias e serviços temporários que se encaixam na
                    sua rotina. Escolha oportunidades de acordo com suas
                    habilidades, defina sua disponibilidade e garanta uma renda
                    extra trabalhando com flexibilidade.
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card
              sx={{
                height: '100%',
                p: 3,
                border: 1,
                borderColor: 'primary.main',
              }}
            >
              <Box sx={{ display: 'flex', gap: 2 }}>
                <Box
                  sx={{
                    pr: 2,
                    borderRight: '2px solid',
                    borderColor: 'primary.main',
                    alignSelf: 'flex-start',
                  }}
                >
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: 'rgba(42, 243, 115, 0.23)',
                      display: 'flex',
                      alignItems: 'start',
                      alignSelf: 'flex-start',
                    }}
                  >
                    <MdBusinessCenter color="#22C55E" size={50} />
                  </Box>
                </Box>
                <Box>
                  <Typography variant="h5" sx={{ mb: 1 }}>
                    Para quem quer Contratar
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Encontre profissionais qualificados para demandas
                    específicas e urgentes. Publique sua necessidade pontual,
                    analise perfis avaliados e contrate mão de obra confiável
                    com rapidez e segurança.
                  </Typography>
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 2,
            my: 4,
          }}
        >
          <Box
            sx={{
              width: '68px',
              height: '4px',
              borderRadius: 2,
              background:
                'linear-gradient(to right, transparent 0%, #22C55E 30%)',
            }}
          />
          <Typography variant="h3" color="white">
            Por que usar a nossa plataforma?
          </Typography>
          <Box
            sx={{
              width: '68px',
              height: '4px',
              borderRadius: 2,
              background:
                'linear-gradient(to right, #22C55E 70%, transparent 100%)',
            }}
          />
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                p: 2,
                border: 1,
                borderColor: 'primary.main',
              }}
            >
              <Box sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
                <Box
                  sx={{
                    height: '48px',
                    width: '50px',
                    borderRadius: 1,
                    backgroundColor: 'rgba(42, 243, 115, 0.23)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <FaSearch color="#22C55E" size={28} />
                </Box>
                <Box
                  sx={{
                    height: '32px',
                    borderLeft: '2px solid',
                    borderColor: 'primary.main',
                    alignSelf: 'center',
                  }}
                />

                <Typography variant="h6">
                  Busca Inteligente e Candidatura
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Encontre oportunidades e profissionais de forma simples. Se
                  você é candidato, tem total liberdade para explorar, buscar e
                  se candidatar às vagas que melhor se encaixam na sua rotina.
                  Se você é recrutador, basta criar a vaga na plataforma e
                  escolher o profissional ideal analisando o perfil e o
                  currículo dos interessados diretamente pela plataforma.
                </Typography>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                p: 2,
                border: 1,
                borderColor: 'primary.main',
              }}
            >
              <Box sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
                <Box
                  sx={{
                    height: '48px',
                    width: '50px',
                    borderRadius: 1,
                    backgroundColor: 'rgba(42, 243, 115, 0.23)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MdVerifiedUser color="#22C55E" size={30} />
                </Box>
                <Box
                  sx={{
                    height: '32px',
                    borderLeft: '2px solid',
                    borderColor: 'primary.main',
                    alignSelf: 'center',
                  }}
                />
                <Typography variant="h6" color="white">
                  Praticidade e Segurança Digital
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Resolva tudo em um só lugar, sem riscos. A plataforma une a
                  facilidade de se candidatar e analisar perfis com uma carteira
                  digital protegida. Após o recrutador avaliar o currículo e
                  escolher o candidato ideal para a vaga, o pagamento é feito
                  pelo sistema e o valor fica guardado em segurança. O dinheiro
                  só é liberado para o profissional quando o serviço pontual é
                  concluído com sucesso, garantindo que a empresa receba o
                  combinado e o trabalhador tenha a certeza do recebimento.
                </Typography>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} md={4}>
            <Card
              sx={{
                height: '100%',
                p: 2,
                border: 1,
                borderColor: 'primary.main',
              }}
            >
              <Box sx={{ display: 'flex', gap: 1.5, mb: 1 }}>
                <Box
                  sx={{
                    height: '48px',
                    width: '50px',
                    borderRadius: 1,
                    backgroundColor: 'rgba(42, 243, 115, 0.23)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <MdFolderCopy color="#22C55E" size={30} />
                </Box>
                <Box
                  sx={{
                    height: '32px',
                    borderLeft: '2px solid',
                    borderColor: 'primary.main',
                    alignSelf: 'center',
                  }}
                />
                <Typography variant="h6" color="white">
                  Tudo Organizado e Centralizado
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Tenha uma visão clara de todas as suas atividades em um único
                  painel. Os candidatos podem acompanhar o andamento de suas
                  candidaturas, consultar as oportunidades disponíveis e
                  verificar quais processos seletivos estão avançando. Já os
                  recrutadores podem gerenciar suas vagas publicadas, analisar
                  os candidatos inscritos e acompanhar o processo de seleção de
                  cada oportunidade. Dessa forma, a plataforma facilita a
                  organização e o gerenciamento de serviços pontuais, tornando
                  cada etapa mais prática, intuitiva e eficiente.
                </Typography>
              </Box>
            </Card>
          </Grid>
        </Grid>

        <Box sx={{ mt: 6 }}>
          <Card
            sx={{
              height: '100%',
              p: 3,
              border: 1,
              borderColor: 'primary.main',
            }}
          >
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    textAlign: 'left',
                    alignItems: 'center',
                    height: '100%',
                  }}
                >
                  <Box
                    sx={{
                      pr: 2,
                      borderRight: '2px solid',
                      borderColor: 'primary.main',
                      height: '120px',
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <Box
                      sx={{
                        width: '90px',
                        height: '90px',
                        borderRadius: 2,
                        backgroundColor: 'rgba(42, 243, 115, 0.23)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <FaHandshake color="#22C55E" size={65} />
                    </Box>
                  </Box>

                  <Box>
                    <Typography variant="h5" color="white" sx={{ mb: 2 }}>
                      Faça parte do Serviços Extras
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      Seja você um profissional em busca de uma renda extra ou
                      uma empresa que precisa de mão de obra para serviços
                      pontuais, a plataforma foi criada para facilitar essa
                      conexão. Encontre oportunidades, conecte-se com
                      profissionais e conte com uma plataforma que reúne
                      contratação e pagamentos em um só lugar. Crie sua conta e
                      faça parte do Serviços Extras, tornando suas experiências
                      profissionais mais práticas, organizadas e acessíveis.
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid
                item
                xs={12}
                md={4}
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 2,
                    alignItems: 'center',
                    width: '100%',
                  }}
                >
                  <Button
                    fullWidth
                    startIcon={<MdPersonAdd size={25} />}
                    variant="contained"
                    sx={{ minHeight: '48px', fontWeight: 'bold' }}
                    onClick={() => navigate('/register')}
                  >
                    Criar conta
                  </Button>
                  <Button
                    fullWidth
                    startIcon={<MdLogin size={25} />}
                    variant="outlined"
                    sx={{
                      minHeight: '48px',
                      fontWeight: 'bold',
                    }}
                    onClick={() => navigate('/home')}
                  >
                    Entrar
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}

export default AboutDesktop;
