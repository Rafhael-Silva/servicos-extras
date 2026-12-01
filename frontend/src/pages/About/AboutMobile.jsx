import { useNavigate } from 'react-router';
import { useState, useRef } from 'react';
import logoMaos from '../../assets/images/ServiçosExtrasMaos.png';
import {
  MdArrowBack,
  MdFolderCopy,
  MdLogin,
  MdPersonAdd,
  MdPersonSearch,
  MdVerifiedUser,
} from 'react-icons/md';
import { FaSearch, FaUserCheck } from 'react-icons/fa';
import { Box, Button, Card, Typography } from '@mui/material';

function AboutMobile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('trabalhar');
  const [activeCard, setActiveCard] = useState(0);
  const carouselRef = useRef(null);

  const handleCarouselScroll = () => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const card = carousel.firstElementChild;
    if (!card) return;

    const styles = window.getComputedStyle(carousel);
    const gap = parseFloat(styles.columnGap) || 0;
    const cardStep = card.getBoundingClientRect().width + gap;

    setActiveCard(Math.round(carousel.scrollLeft / cardStep));
  };

  return (
    <Box
      sx={{
        backgroundColor: 'background.default',
        minHeight: '100vh',
        width: '100%',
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
            maxWidth: '700px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            px: { xs: 4, sm: 4 },
            boxSizing: 'border-box',
          }}
        >
          <Box
            component="img"
            src={logoMaos}
            alt="Sobre a plataforma"
            sx={{
              width: 'auto',
              height: { xs: '55px', md: '65px' },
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
        sx={{
          width: '100%',
          maxWidth: '750px',
          px: { xs: 1, sm: 4 },
          pb: 6,
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Box
          sx={{
            px: { xs: 2, sm: 4 },
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 2,
            mt: 1,
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: 'white', fontSize: { xs: '2rem', sm: '2.5rem' } }}
          >
            Conectando pessoas e{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              oportunidades.
            </Box>
          </Typography>
          <Typography variant="body2" sx={{ color: 'white' }}>
            Transformando a maneira como pessoas e empresas encontram
            oportunidades e estabelecem conexões profissionais de forma simples,
            segura e organizada.
          </Typography>
        </Box>

        <Box
          sx={{
            mx: { xs: 3, sm: 4 },
            border: '2px solid',
            borderRadius: 3,
            borderColor: 'primary.dark',
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            p: 0.5,
            boxSizing: 'border-box',
          }}
        >
          <Button
            fullWidth
            variant={activeTab === 'trabalhar' ? 'contained' : 'text'}
            onClick={() => setActiveTab('trabalhar')}
            sx={{ borderRadius: 3, fontWeight: 'bold' }}
          >
            Quero Trabalhar
          </Button>
          <Button
            fullWidth
            variant={activeTab === 'contratar' ? 'contained' : 'text'}
            onClick={() => setActiveTab('contratar')}
            sx={{ borderRadius: 3, fontWeight: 'bold' }}
          >
            Quero Contratar
          </Button>
        </Box>

        {activeTab === 'trabalhar' ? (
          <Box sx={{ px: { xs: 4, sm: 4 } }}>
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
                  <FaUserCheck size={30} color="#22C55E" />
                </Box>
                <Box
                  sx={{
                    height: '48px',
                    borderLeft: '2px solid',
                    borderColor: 'primary.main',
                  }}
                />
                <Typography variant="h5">Para quem quer Trabalhar</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Encontre diárias e serviços temporários que se encaixam na sua
                  rotina. Escolha oportunidades de acordo com suas habilidades,
                  defina sua disponibilidade e garanta uma renda extra
                  trabalhando com flexibilidade.
                </Typography>
              </Box>
            </Card>
          </Box>
        ) : (
          <Box sx={{ px: { xs: 4, sm: 4 } }}>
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
                  <MdPersonSearch size={35} color="#22C55E" />
                </Box>

                <Box
                  sx={{
                    height: '48px',
                    borderLeft: '2px solid',
                    borderColor: 'primary.main',
                  }}
                />
                <Typography variant="h5">Para quem quer Contratar</Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Encontre profissionais qualificados para demandas específicas
                  e urgentes. Publique sua necessidade pontual, analise perfis
                  avaliados e contrate mão de obra confiável com rapidez e
                  segurança.
                </Typography>
              </Box>
            </Card>
          </Box>
        )}

        <Box
          sx={{
            px: { xs: 4, sm: 4 },
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 1.5,
            mb: -3,
          }}
        >
          <Box
            sx={{
              width: '50px',
              height: '4px',
              background:
                'linear-gradient(to right, transparent 0%, #22C55E 30%)',
              borderRadius: 2,
            }}
          />
          <Typography variant="h6" color="white" sx={{ textAlign: 'center' }}>
            Por que usar a nossa plataforma?
          </Typography>
          <Box
            sx={{
              width: '50px',
              height: '4px',
              borderRadius: 2,
              background:
                'linear-gradient(to right, #22C55E 70%, transparent 100%)',
            }}
          />
        </Box>

        <Box
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          sx={{
            display: 'flex',
            overflowX: 'auto',
            scrollSnapType: 'x mandatory',
            gap: 6,
            width: '100%',
            py: 4,
            px: 4,
            boxSizing: 'border-box',
            '&::-webkit-scrollbar': {
              display: 'none',
            },
            scrollbarWidth: 'none',
          }}
        >
          <Card
            sx={{
              flex: '0 0 100%',
              boxSizing: 'border-box',
              scrollSnapAlign: 'center',
              minHeight: 280,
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
                <FaSearch size={28} color="#22C55E" />
              </Box>
              <Box
                sx={{
                  height: '48px',
                  borderLeft: '2px solid',
                  borderColor: 'primary.main',
                }}
              />
              <Typography variant="h5">
                Busca Inteligente e Candidatura
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Encontre oportunidades e profissionais de forma simples. Se você
                é candidato, explore as vagas disponíveis, pesquise
                oportunidades e candidate-se àquelas que melhor se encaixam na
                sua rotina e no seu perfil. Se você é recrutador, crie sua vaga
                na plataforma e encontre o profissional ideal analisando os
                perfis e currículos dos candidatos diretamente pelo sistema,
                tornando a contratação mais rápida e organizada.
              </Typography>
            </Box>
          </Card>

          <Card
            sx={{
              flex: '0 0 100%',
              boxSizing: 'border-box',
              scrollSnapAlign: 'center',
              minHeight: 280,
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
                <MdVerifiedUser size={30} color="#22C55E" />
              </Box>
              <Box
                sx={{
                  height: '48px',
                  borderLeft: '2px solid',
                  borderColor: 'primary.main',
                }}
              />
              <Typography variant="h5">
                Praticidade e Segurança Digital
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Resolva tudo em um só lugar, com praticidade e segurança. A
                plataforma facilita a busca por oportunidades, a candidatura e a
                análise de perfis, reunindo as principais etapas da contratação
                em um único ambiente. Candidatos podem apresentar suas
                experiências e informações profissionais, enquanto recrutadores
                conseguem avaliar os perfis e currículos dos interessados antes
                de escolher o profissional mais adequado para cada serviço.
              </Typography>
            </Box>
          </Card>

          <Card
            sx={{
              flex: '0 0 100%',
              boxSizing: 'border-box',
              scrollSnapAlign: 'center',
              minHeight: 280,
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
                <MdFolderCopy size={30} color="#22C55E" />
              </Box>
              <Box
                sx={{
                  height: '48px',
                  borderLeft: '2px solid',
                  borderColor: 'primary.main',
                }}
              />
              <Typography variant="h5">
                Tudo Organizado e Centralizado
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">
                Em um único painel os candidatos podem acompanhar suas
                candidaturas, consultar novas oportunidades e verificar quais
                vagas estão em andamento. Já os recrutadores podem gerenciar
                suas vagas publicadas, analisar os candidatos interessados e
                acompanhar suas escolhas. Dessa forma, a plataforma mantém
                oportunidades, candidatos e contratações organizados em um único
                lugar, tornando todo o processo mais prático, intuitivo e
                eficiente.
              </Typography>
            </Box>
          </Card>
        </Box>

        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 2,
            mt: -3,
          }}
        >
          {[0, 1, 2].map((index) => (
            <Box
              key={index}
              sx={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor:
                  activeCard === index ? 'primary.main' : 'white',
              }}
            />
          ))}
        </Box>

        <Box
          sx={{
            px: { xs: 4, sm: 4 },
            display: 'flex',
            alignItems: 'center',
            mt: 2,
          }}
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
              startIcon={<MdPersonAdd size={30} />}
              variant="contained"
              sx={{ height: '45px', minHeight: '45px', fontWeight: 'bold' }}
              onClick={() => navigate('/register')}
            >
              Criar conta
            </Button>
            <Button
              fullWidth
              startIcon={<MdLogin size={30} />}
              variant="outlined"
              sx={{
                height: '45px',
                minHeight: '45px',
                fontWeight: 'bold',
              }}
              onClick={() => navigate('/home')}
            >
              Entrar
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default AboutMobile;
