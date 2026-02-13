import { Box, Container, Typography, Stack, Chip, Paper } from "@mui/material";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import WorkspacePremiumOutlinedIcon from "@mui/icons-material/WorkspacePremiumOutlined";
import EmojiEventsOutlinedIcon from "@mui/icons-material/EmojiEventsOutlined";

/**
 * Seção Técnica - História e Expertise Real
 * Visual profissional escuro com humanização
 */
const TechnicianSection = () => {
  // Métricas reais de experiência
  const experienceMetrics = [
    {
      icon: <WorkspacePremiumOutlinedIcon sx={{ fontSize: 32 }} />,
      number: "2.247",
      label: "Aparelhos reparados",
      description: "iPhones, iPads e MacBooks consertados desde 2019",
      color: "#00d4ff",
    },
    {
      icon: <SchoolOutlinedIcon sx={{ fontSize: 32 }} />,
      number: "5+",
      label: "Anos de experiência",
      description: "Exclusivamente focado em produtos Apple",
      color: "#66bb6a",
    },
    {
      icon: <EmojiEventsOutlinedIcon sx={{ fontSize: 32 }} />,
      number: "94%",
      label: "Taxa de reparo bem-sucedido",
      description: "Incluindo casos considerados impossíveis",
      color: "#ffa726",
    },
    {
      icon: <VerifiedUserOutlinedIcon sx={{ fontSize: 32 }} />,
      number: "3",
      label: "Certificações técnicas",
      description: "Microsolda, diagnóstico e recuperação de dados",
      color: "#8e99a4",
    },
  ];

  return (
    <Box
      sx={{
        bgcolor: "#13162d",
        py: { xs: 6, md: 10 },
        position: "relative",
        overflow: "hidden",
        backgroundImage: `url('/pcb-pattern.svg')`,
        backgroundSize: "200px 200px",
        backgroundRepeat: "repeat",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(135deg, rgba(10, 14, 39, 0.9) 0%, rgba(19, 22, 45, 0.85) 100%)",
          zIndex: 0,
        },
      }}
    >
      {/* Efeito de fundo decorativo */}
      <Box
        sx={{
          position: "absolute",
          top: -50,
          right: -50,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
          animation: "float 10s ease-in-out infinite",
          zIndex: 0,
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0) translateX(0)" },
            "50%": { transform: "translateY(-30px) translateX(-20px)" },
          },
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
        {/* Título da Seção */}
        <Stack spacing={2} sx={{ alignItems: "center", mb: 6 }}>
          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: "1.8rem", md: "2.5rem" },
              fontWeight: 700,
              color: "#e0e6ed",
              textAlign: "center",
              position: "relative",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "-8px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "80px",
                height: "2px",
                background:
                  "linear-gradient(90deg, transparent, #00d4ff, transparent)",
              },
            }}
          >
            Rodrigo Santos
          </Typography>

          <Typography
            variant="overline"
            sx={{
              fontFamily: "'Roboto Mono', monospace",
              fontSize: "0.7rem",
              letterSpacing: "2px",
              color: "#00d4ff",
              opacity: 0.8,
              textTransform: "uppercase",
            }}
          >
            [ Técnico Especialista em Apple ]
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#e0e6ed",
              textAlign: "center",
              maxWidth: "800px",
              lineHeight: 1.8,
            }}
          >
            Em 2019, eu consertei meu primeiro iPhone — uma tela quebrada que eu
            mesmo quebrei. Aquilo me fascinou tanto que virei técnico
            especializado. Hoje, já são mais de 2.200 aparelhos reparados, desde
            trocas simples de bateria até casos complexos de microsolda que
            outros técnicos recusaram.
          </Typography>

          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: "0.95rem", md: "1rem" },
              color: "#8e99a4",
              textAlign: "center",
              maxWidth: "750px",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            O que mais me motiva é quando alguém chega dizendo que seu aparelho
            "não tem mais jeito" — e eu consigo recuperar. Seja um MacBook que
            molhou, um iPhone que não liga, ou dados que pareciam perdidos.
          </Typography>

          {/* Badges de destaque */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{ mt: 3 }}
          >
            <Chip
              label="Santa Cruz do Sul, RS"
              sx={{
                bgcolor: "rgba(0, 212, 255, 0.15)",
                color: "#00d4ff",
                fontFamily: "'Roboto Mono', monospace",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
                border: "1px solid rgba(0, 212, 255, 0.3)",
                py: 2.5,
                px: 1,
              }}
            />
            <Chip
              label="5 anos exclusivamente Apple"
              sx={{
                bgcolor: "rgba(102, 187, 106, 0.15)",
                color: "#66bb6a",
                fontFamily: "'Roboto Mono', monospace",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
                border: "1px solid rgba(102, 187, 106, 0.3)",
                py: 2.5,
                px: 1,
              }}
            />
            <Chip
              label="Desde 2019"
              sx={{
                bgcolor: "rgba(255, 167, 38, 0.15)",
                color: "#ffa726",
                fontFamily: "'Roboto Mono', monospace",
                fontWeight: 600,
                fontSize: "0.75rem",
                letterSpacing: "0.5px",
                border: "1px solid rgba(255, 167, 38, 0.3)",
                py: 2.5,
                px: 1,
              }}
            />
          </Stack>
        </Stack>

        {/* Foto do Técnico -Estilo Técnico */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 6,
          }}
        >
          <Box
            sx={{
              position: "relative",
              width: { xs: "200px", sm: "250px", md: "280px" },
              height: { xs: "200px", sm: "250px", md: "280px" },
              borderRadius: 2,
              overflow: "hidden",
              border: "2px solid rgba(0, 212, 255, 0.3)",
              boxShadow: "0 0 30px rgba(0, 212, 255, 0.2)",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background:
                  "linear-gradient(135deg, rgba(0, 212, 255, 0.1) 0%, transparent 50%)",
                zIndex: 1,
                pointerEvents: "none",
              },
              "&::after": {
                content: '""',
                position: "absolute",
                top: "-2px",
                right: "-2px",
                width: "30px",
                height: "30px",
                backgroundImage: "url('/circuit-corner.svg')",
                backgroundSize: "contain",
                zIndex: 2,
              },
            }}
          >
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=400&h=400&fit=crop"
              alt="Técnico trabalhando em microsolda - buyStore"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                filter: "grayscale(20%) contrast(1.1)",
              }}
            />

            {/* Label Técnico sobre a foto */}
            <Box
              sx={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                bgcolor: "rgba(10, 14, 39, 0.9)",
                backdropFilter: "blur(10px)",
                p: 1.5,
                borderTop: "1px solid rgba(0, 212, 255, 0.3)",
                zIndex: 2,
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  fontFamily: "'Roboto Mono', monospace",
                  fontSize: "0.7rem",
                  color: "#00d4ff",
                  letterSpacing: "1px",
                  textAlign: "center",
                  display: "block",
                }}
              >
                [ BANCADA DE TRABALHO ]
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Cards de Métricas de Experiência */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {experienceMetrics.map((metric, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 calc(50% - 12px)",
                  md: "1 1 calc(25% - 18px)",
                },
                maxWidth: { md: "280px" },
                p: 3,
                borderRadius: 2,
                background: "linear-gradient(145deg, #1a1f3a 0%, #0f1226 100%)",
                border: "1px solid",
                borderColor: "rgba(0, 212, 255, 0.15)",
                borderLeft: "3px solid",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: `0 12px 24px ${metric.color}33`,
                  borderColor: metric.color,
                  borderLeftColor: metric.color,
                  "& .metric-icon": {
                    color: metric.color,
                    transform: "scale(1.1)",
                  },
                  "& .metric-number": {
                    color: metric.color,
                  },
                  "&::before": {
                    opacity: 1,
                  },
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  bgcolor: metric.color,
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                },
              }}
            >
              {/* Ícone */}
              <Box
                className="metric-icon"
                sx={{
                  color: `${metric.color}cc`,
                  mb: 2,
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {metric.icon}
              </Box>

              {/* Número destacado */}
              <Typography
                className="metric-number"
                variant="h3"
                sx={{
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  fontWeight: 700,
                  color: "#e0e6ed",
                  mb: 0.5,
                  fontFamily: "'Roboto Mono', monospace",
                  transition: "color 0.3s ease",
                }}
              >
                {metric.number}
              </Typography>

              {/* Label */}
              <Typography
                variant="h6"
                sx={{
                  fontSize: "0.95rem",
                  fontWeight: 600,
                  color: "#e0e6ed",
                  mb: 1.5,
                }}
              >
                {metric.label}
              </Typography>

              {/* Descrição */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.8rem",
                  color: "#8e99a4",
                  lineHeight: 1.5,
                }}
              >
                {metric.description}
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* Especialização atual */}
        <Box
          sx={{
            mt: 6,
            p: 4,
            bgcolor: "rgba(0, 212, 255, 0.08)",
            borderRadius: 2,
            border: "1px dashed rgba(0, 212, 255, 0.3)",
            textAlign: "center",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              fontWeight: 600,
              color: "#e0e6ed",
              mb: 2,
            }}
          >
            Por que me especializei só em Apple?
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: "0.95rem", md: "1rem" },
              color: "#8e99a4",
              maxWidth: "750px",
              mx: "auto",
              lineHeight: 1.8,
              mb: 2,
            }}
          >
            Aprendi que para fazer um trabalho realmente bom, é melhor ser
            especialista em uma coisa do que fazer tudo mais ou menos. Quando
            você conserta só produtos Apple, conhece cada detalhe, cada problema
            comum, cada solução que funciona.
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: "0.9rem", md: "0.95rem" },
              color: "#8e99a4",
              maxWidth: "700px",
              mx: "auto",
              lineHeight: 1.7,
              fontStyle: "italic",
            }}
          >
            Se o seu aparelho não tem mais garantia oficial ou você quer um
            reparo rápido e honesto, é só chamar. Vou te dizer exatamente o que
            precisa ser feito — sem enrolação.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default TechnicianSection;
