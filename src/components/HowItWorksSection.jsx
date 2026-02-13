import { Box, Container, Typography, Paper, Stack } from "@mui/material";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import SearchOutlinedIcon from "@mui/icons-material/SearchOutlined";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

/**
 * Seção Como Funciona - Remove objeções e aumenta conversão
 * Foco em transparência, rapidez e segurança
 */
const HowItWorksSection = ({ id }) => {
  const steps = [
    {
      number: "01",
      icon: <ChatBubbleOutlineIcon sx={{ fontSize: 40 }} />,
      title: "Você manda mensagem",
      description:
        "Chama no WhatsApp, descreve o problema e manda uma foto se quiser. Respondemos em minutos.",
      highlight: "Resposta rápida",
      color: "#00d4ff",
    },
    {
      number: "02",
      icon: <SearchOutlinedIcon sx={{ fontSize: 40 }} />,
      title: "Fazemos o diagnóstico",
      description:
        "Analisamos seu aparelho com equipamento profissional. O diagnóstico é gratuito — você não paga nada se não resolver fazer o conserto.",
      highlight: "Diagnóstico grátis",
      color: "#66bb6a",
    },
    {
      number: "03",
      icon: <BuildOutlinedIcon sx={{ fontSize: 40 }} />,
      title: "Você aprova e consertamos",
      description:
        "Te passamos o valor exato e o prazo. Se você aprovar, fazemos o reparo. Maioria dos serviços fica pronta em 30-60 minutos.",
      highlight: "Sem surpresas",
      color: "#ffa726",
    },
    {
      number: "04",
      icon: <CheckCircleOutlineIcon sx={{ fontSize: 40 }} />,
      title: "Devolvemos testado",
      description:
        "Testamos tudo na sua frente antes de você ir embora. Você recebe garantia por escrito de 90 dias em todos os serviços.",
      highlight: "Garantia real",
      color: "#00d4ff",
    },
  ];

  return (
    <Box
      id={id}
      sx={{
        bgcolor: "#13162d",
        py: { xs: 6, md: 10 },
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.02) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
        position: "relative",
      }}
    >
      <Container maxWidth="lg">
        {/* Título da Seção */}
        <Stack spacing={2} sx={{ alignItems: "center", mb: 8 }}>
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
            Como funciona o conserto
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
            [ Processo Simples e Transparente ]
          </Typography>

          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", md: "1.1rem" },
              color: "#8e99a4",
              textAlign: "center",
              maxWidth: "700px",
              lineHeight: 1.8,
            }}
          >
            Sem burocracia, sem enrolação. Do primeiro contato até a devolução
            do seu aparelho funcionando, tudo é feito para ser rápido e seguro.
          </Typography>
        </Stack>

        {/* Cards dos Passos */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 4,
            position: "relative",
          }}
        >
          {steps.map((step, index) => (
            <Box
              key={index}
              sx={{
                position: "relative",
                // Linha conectora vertical (exceto no último)
                "&::after":
                  index < steps.length - 1
                    ? {
                        content: '""',
                        position: "absolute",
                        left: { xs: "24px", md: "40px" },
                        top: "100%",
                        width: "2px",
                        height: "32px",
                        background: `linear-gradient(180deg, ${step.color}66, transparent)`,
                        zIndex: 0,
                      }
                    : {},
              }}
            >
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, md: 4 },
                  borderRadius: 3,
                  background:
                    "linear-gradient(135deg, #1a1f3a 0%, #0f1226 100%)",
                  border: "1px solid rgba(142, 153, 164, 0.2)",
                  borderLeft: `4px solid ${step.color}`,
                  display: "flex",
                  flexDirection: { xs: "column", md: "row" },
                  alignItems: { xs: "flex-start", md: "center" },
                  gap: { xs: 2, md: 4 },
                  position: "relative",
                  overflow: "hidden",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  "&:hover": {
                    transform: "translateX(8px)",
                    boxShadow: `0 8px 32px ${step.color}33`,
                    borderLeftWidth: "6px",
                    "& .step-number": {
                      color: step.color,
                      transform: "scale(1.1)",
                    },
                    "& .step-icon": {
                      color: step.color,
                      transform: "translateY(-4px)",
                    },
                  },
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: "150px",
                    height: "150px",
                    background: `radial-gradient(circle, ${step.color}11 0%, transparent 70%)`,
                    borderRadius: "50%",
                    transform: "translate(30%, -30%)",
                  },
                }}
              >
                {/* Número do Passo */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    minWidth: { md: "80px" },
                  }}
                >
                  <Typography
                    className="step-number"
                    sx={{
                      fontFamily: "'Roboto Mono', monospace",
                      fontSize: { xs: "2.5rem", md: "3rem" },
                      fontWeight: 700,
                      color: `${step.color}aa`,
                      lineHeight: 1,
                      transition: "all 0.3s ease",
                    }}
                  >
                    {step.number}
                  </Typography>
                </Box>

                {/* Ícone */}
                <Box
                  className="step-icon"
                  sx={{
                    color: `${step.color}cc`,
                    display: { xs: "none", sm: "block" },
                    transition: "all 0.3s ease",
                  }}
                >
                  {step.icon}
                </Box>

                {/* Conteúdo */}
                <Box sx={{ flex: 1 }}>
                  <Stack spacing={1}>
                    {/* Título */}
                    <Typography
                      variant="h5"
                      sx={{
                        fontSize: { xs: "1.3rem", md: "1.5rem" },
                        fontWeight: 600,
                        color: "#e0e6ed",
                      }}
                    >
                      {step.title}
                    </Typography>

                    {/* Descrição */}
                    <Typography
                      variant="body2"
                      sx={{
                        fontSize: { xs: "0.95rem", md: "1rem" },
                        color: "#8e99a4",
                        lineHeight: 1.7,
                        maxWidth: "650px",
                      }}
                    >
                      {step.description}
                    </Typography>

                    {/* Badge de destaque */}
                    <Box
                      sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        bgcolor: `${step.color}22`,
                        color: step.color,
                        px: 2,
                        py: 0.5,
                        borderRadius: 1,
                        border: `1px solid ${step.color}44`,
                        width: "fit-content",
                        mt: 1,
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          fontFamily: "'Roboto Mono', monospace",
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          letterSpacing: "0.5px",
                        }}
                      >
                        ✓ {step.highlight}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              </Paper>
            </Box>
          ))}
        </Box>

        {/* CTA Final - Tranquilizador */}
        <Box
          sx={{
            mt: 8,
            p: 4,
            bgcolor: "rgba(0, 212, 255, 0.08)",
            borderRadius: 3,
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
            Tem alguma dúvida sobre o processo?
          </Typography>
          <Typography
            variant="body2"
            sx={{
              fontSize: { xs: "0.95rem", md: "1rem" },
              color: "#8e99a4",
              maxWidth: "650px",
              mx: "auto",
              lineHeight: 1.8,
            }}
          >
            Pode chamar no WhatsApp. Explico tudo com calma, sem compromisso. A
            ideia é você se sentir seguro antes de trazer seu aparelho.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default HowItWorksSection;
