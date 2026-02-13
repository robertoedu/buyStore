import { Box, Container, Typography, Paper } from "@mui/material";
import VerifiedUserOutlined from "@mui/icons-material/VerifiedUserOutlined";
import SearchOutlined from "@mui/icons-material/SearchOutlined";
import EngineeringOutlined from "@mui/icons-material/EngineeringOutlined";
import DiamondOutlined from "@mui/icons-material/DiamondOutlined";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import SpeedOutlined from "@mui/icons-material/SpeedOutlined";

/**
 * Seção de Diferenciais da Empresa
 * Destaca por que escolher esta assistência técnica
 * Layout Flexbox com flexWrap
 */
const DifferentialsSection = () => {
  // Lista de diferenciais competitivos
  const differentials = [
    {
      icon: <VerifiedUserOutlined sx={{ fontSize: 45 }} />,
      title: "Garantia escrita de 90 dias",
      description: "Todos os serviços acompanham garantia real e documentada.",
    },
    {
      icon: <SearchOutlined sx={{ fontSize: 45 }} />,
      title: "Diagnóstico gratuito",
      description: "Análise completa sem compromisso antes de qualquer reparo.",
    },
    {
      icon: <EngineeringOutlined sx={{ fontSize: 45 }} />,
      title: "Técnicos especializados",
      description: "Equipe treinada exclusivamente para produtos Apple.",
    },
    {
      icon: <DiamondOutlined sx={{ fontSize: 45 }} />,
      title: "Peças de qualidade premium",
      description: "Utilizamos apenas componentes certificados e testados.",
    },
    {
      icon: <GroupsOutlined sx={{ fontSize: 45 }} />,
      title: "+2000 aparelhos consertados",
      description: "Experiência comprovada em Santa Cruz do Sul e região.",
    },
    {
      icon: <SpeedOutlined sx={{ fontSize: 45 }} />,
      title: "Atendimento rápido",
      description: "Orçamento em minutos pelo WhatsApp e reparo ágil.",
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: "#0f1226",
        py: { xs: 6, md: 10 },
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
      }}
    >
      <Container maxWidth="lg">
        {/* Título da Seção */}
        <Typography
          variant="h3"
          sx={{
            fontSize: { xs: "1.8rem", md: "2.5rem" },
            fontWeight: 700,
            color: "#e0e6ed",
            textAlign: "center",
            mb: 2,
            position: "relative",
            "&::after": {
              content: '""',
              position: "absolute",
              bottom: "-8px",
              left: "50%",
              transform: "translateX(-50%)",
              width: "60px",
              height: "2px",
              background:
                "linear-gradient(90deg, transparent, #00d4ff, transparent)",
            },
          }}
        >
          Por que somos a assistência mais confiável de Santa Cruz do Sul?
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "1rem", md: "1.1rem" },
            color: "#8e99a4",
            textAlign: "center",
            mb: 6,
            maxWidth: "800px",
            mx: "auto",
          }}
        >
          Nossa missão é entregar excelência em cada atendimento, com
          transparência e compromisso
        </Typography>

        {/* Cards de Diferenciais - Flexbox com Wrap */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {differentials.map((differential, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 calc(50% - 12px)",
                  md: "1 1 calc(33.333% - 16px)",
                },
                maxWidth: { md: "380px" },
                p: 4,
                borderRadius: 3,
                background: "linear-gradient(135deg, #1a1f3a 0%, #0f1226 100%)",
                border: "1px solid rgba(142, 153, 164, 0.2)",
                borderLeft: "3px solid #00d4ff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 12px 24px rgba(0, 212, 255, 0.2)",
                  borderColor: "#00d4ff",
                  borderLeftWidth: "3px",
                  "& .differential-icon": {
                    transform: "scale(1.1)",
                  },
                },
              }}
            >
              {/* Ícone do Diferencial */}
              <Box
                className="differential-icon"
                sx={{
                  color: "#00d4ff",
                  mb: 2,
                  transition: "transform 0.3s ease",
                }}
              >
                {differential.icon}
              </Box>

              {/* Título do Diferencial */}
              <Typography
                variant="h6"
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  color: "#e0e6ed",
                  mb: 1.5,
                }}
              >
                {differential.title}
              </Typography>

              {/* Descrição */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.95rem",
                  color: "#8e99a4",
                  lineHeight: 1.6,
                }}
              >
                {differential.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default DifferentialsSection;
