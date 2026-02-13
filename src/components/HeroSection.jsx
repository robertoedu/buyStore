import { useState, useEffect } from "react";
import { Box, Container, Typography, Stack } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";

// Frases para efeito de digitação
const TYPING_PHRASES = [
  "Assistência Apple…",
  "Reparo em minutos…",
  "Garantia de verdade…",
];

/**
 * Hero Section - Visual técnico profissional com efeito de digitação
 * Layout 100% Flexbox com textura PCB e paleta escura
 */
const HeroSection = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPING_PHRASES[phraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000; // Pausa após completar a frase

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          // Digitando
          if (displayedText.length < currentPhrase.length) {
            setDisplayedText(currentPhrase.slice(0, displayedText.length + 1));
          } else {
            // Completou a digitação, aguarda e começa a deletar
            setTimeout(() => setIsDeleting(true), pauseTime);
          }
        } else {
          // Deletando
          if (displayedText.length > 0) {
            setDisplayedText(displayedText.slice(0, -1));
          } else {
            // Completou a deleção, vai para próxima frase
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % TYPING_PHRASES.length);
          }
        }
      },
      isDeleting
        ? typingSpeed
        : displayedText.length === currentPhrase.length
          ? 0
          : typingSpeed,
    );

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, phraseIndex]);

  return (
    <Box
      sx={{
        background: `
          linear-gradient(135deg, rgba(15, 18, 38, 0.95) 0%, rgba(10, 14, 39, 0.90) 100%),
          url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0,212,255,0.05)" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>')
        `,
        backgroundSize: "cover, 50px 50px",
        bgcolor: "#0f1226",
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        py: { xs: 6, md: 8 },
        position: "relative",
        overflow: "hidden",
        "&::before": {
          content: '""',
          position: "absolute",
          top: "-20%",
          right: "-10%",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,212,255,0.08) 0%, transparent 70%)",
          animation: "float 12s ease-in-out infinite",
        },
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: "-20%",
          left: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(102,187,106,0.06) 0%, transparent 70%)",
          animation: "float 15s ease-in-out infinite reverse",
        },
        "@keyframes float": {
          "0%, 100%": { transform: "translateY(0) translateX(0)" },
          "50%": { transform: "translateY(-40px) translateX(20px)" },
        },
      }}
    >
      <Container maxWidth="lg">
        <Stack
          spacing={4}
          sx={{
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Headline Principal */}
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3.5rem" },
              fontWeight: 700,
              color: "#e0e6ed",
              lineHeight: 1.2,
              maxWidth: "900px",
              animation: "fadeIn 0.8s ease-out",
              position: "relative",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: "-10px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "60px",
                height: "3px",
                background:
                  "linear-gradient(90deg, transparent, #00d4ff, transparent)",
              },
              "@keyframes fadeIn": {
                from: { opacity: 0, transform: "translateY(30px)" },
                to: { opacity: 1, transform: "translateY(0)" },
              },
            }}
          >
            buyStore - Assistência Técnica Apple
          </Typography>

          {/* Label Técnico */}
          <Typography
            variant="overline"
            sx={{
              fontFamily: "'Roboto Mono', monospace",
              fontSize: "0.75rem",
              letterSpacing: "2px",
              color: "#00d4ff",
              opacity: 0.8,
              textTransform: "uppercase",
            }}
          >
            [ Especialistas Certificados em Santa Cruz do Sul ]
          </Typography>

          {/* Subheadline com efeito de digitação */}
          <Box
            sx={{
              minHeight: { xs: "80px", md: "100px" },
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "1.3rem", sm: "1.6rem", md: "2rem" },
                fontWeight: 600,
                color: "#00d4ff",
                fontFamily: "'Roboto Mono', monospace",
                letterSpacing: "0.5px",
                position: "relative",
                "&::after": {
                  content: '"|"',
                  color: "#00d4ff",
                  animation: "blink 1s step-end infinite",
                  marginLeft: "2px",
                },
                "@keyframes blink": {
                  "0%, 50%": { opacity: 1 },
                  "51%, 100%": { opacity: 0 },
                },
              }}
            >
              {displayedText}
            </Typography>
          </Box>

          {/* Descrição estática */}
          <Typography
            variant="body1"
            sx={{
              fontSize: { xs: "1rem", sm: "1.1rem", md: "1.2rem" },
              fontWeight: 400,
              color: "#8e99a4",
              maxWidth: "700px",
              lineHeight: 1.6,
            }}
          >
            Reparo especializado de iPhone, iPad, MacBook e Apple Watch com
            microsolda e diagnóstico avançado.
          </Typography>

          {/* Bullet Points de Benefícios */}
          <Stack
            spacing={2}
            sx={{
              alignItems: "flex-start",
              maxWidth: "600px",
              mt: 4,
              p: 3,
              bgcolor: "rgba(26, 31, 58, 0.6)",
              borderRadius: 2,
              border: "1px solid rgba(0, 212, 255, 0.1)",
              backdropFilter: "blur(10px)",
            }}
          >
            {[
              "Garantia escrita no serviço",
              "Diagnóstico gratuito",
              "Atendimento rápido pelo WhatsApp",
            ].map((benefit, index) => (
              <Stack
                key={index}
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <CheckCircleOutlineIcon
                  sx={{
                    color: "#66bb6a",
                    fontSize: 24,
                    opacity: 0.9,
                  }}
                />
                <Typography
                  variant="body1"
                  sx={{
                    fontSize: { xs: "0.95rem", md: "1rem" },
                    color: "#e0e6ed",
                    fontWeight: 400,
                  }}
                >
                  {benefit}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default HeroSection;
