import { Box, Container, Typography, Button, Stack } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { getGeneralQuoteLink } from "../utils/whatsapp";

/**
 * CTA Final - Última chamada para ação antes do rodapé
 * Seção escura destacada para converter visitantes
 */
const FinalCTA = () => {
  return (
    <Box
      sx={{
        bgcolor: "#1a1a1a",
        py: { xs: 8, md: 12 },
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Efeito de gradiente de fundo */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "linear-gradient(135deg, #1a1a1a 0%, #2d3748 100%)",
          opacity: 0.8,
        }}
      />

      <Container maxWidth="md" sx={{ position: "relative", zIndex: 1 }}>
        <Stack
          spacing={4}
          sx={{
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Título do CTA */}
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "1.8rem", sm: "2.5rem", md: "3rem" },
              fontWeight: 700,
              color: "#ffffff",
              lineHeight: 1.2,
            }}
          >
            Seu iPhone quebrou?
          </Typography>

          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: "1.3rem", sm: "1.8rem", md: "2.2rem" },
              fontWeight: 500,
              color: "#e0e0e0",
            }}
          >
            Fale agora com um especialista.
          </Typography>

          {/* Benefícios rápidos */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 1.5, sm: 3 }}
            sx={{
              justifyContent: "center",
              color: "#b0b0b0",
              fontSize: { xs: "0.95rem", md: "1.05rem" },
            }}
          >
            <Typography>✓ Resposta em minutos</Typography>
            <Typography>✓ Orçamento sem compromisso</Typography>
            <Typography>✓ Atendimento humanizado</Typography>
          </Stack>

          {/* Botão Principal */}
          <Button
            variant="contained"
            size="large"
            href={getGeneralQuoteLink()}
            target="_blank"
            startIcon={<WhatsAppIcon sx={{ fontSize: 28 }} />}
            sx={{
              bgcolor: "#25d366",
              color: "#fff",
              px: 6,
              py: 2,
              fontSize: { xs: "1.1rem", md: "1.3rem" },
              fontWeight: 700,
              borderRadius: 3,
              textTransform: "none",
              boxShadow: "0 8px 24px 0 rgba(37, 211, 102, 0.4)",
              "&:hover": {
                bgcolor: "#20ba5a",
                transform: "translateY(-4px)",
                boxShadow: "0 12px 32px 0 rgba(37, 211, 102, 0.6)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Quero meu orçamento agora
          </Button>

          {/* Texto secundário */}
          <Typography
            variant="body2"
            sx={{
              color: "#9e9e9e",
              fontSize: "0.9rem",
              mt: 2,
            }}
          >
            Estamos online e prontos para atender você
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default FinalCTA;
