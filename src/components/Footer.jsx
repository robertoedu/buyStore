import { Box, Container, Typography, Stack } from "@mui/material";
import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlined from "@mui/icons-material/PhoneOutlined";
import EmailOutlined from "@mui/icons-material/EmailOutlined";

/**
 * Footer - Rodapé com informações de contato
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      sx={{
        bgcolor: "#0a0e27",
        color: "#e0e6ed",
        py: { xs: 4, md: 6 },
        borderTop: "1px solid rgba(0, 212, 255, 0.2)",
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
          {/* Nome da Empresa */}
          <Typography
            variant="h5"
            sx={{
              fontSize: { xs: "1.5rem", md: "1.8rem" },
              fontWeight: 700,
              color: "#e0e6ed",
              position: "relative",
              "&::after": {
                content: '"■"',
                color: "#00d4ff",
                fontSize: "0.6rem",
                marginLeft: "4px",
              },
            }}
          >
            buyStore
          </Typography>

          <Typography
            variant="body2"
            sx={{
              fontSize: "1rem",
              color: "#9e9e9e",
              fontWeight: 600,
            }}
          >
            SUA LOJA APPLE EM SANTA CRUZ
          </Typography>

          {/* Informações de Contato - Flexbox */}
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={{ xs: 2, md: 4 }}
            sx={{
              justifyContent: "center",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <LocationOnOutlined sx={{ fontSize: 20, color: "#00d4ff" }} />
              <Typography variant="body2" sx={{ fontSize: "0.9rem" }}>
                Santa Cruz do Sul, RS
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <PhoneOutlined sx={{ fontSize: 20, color: "#00d4ff" }} />
              <Typography variant="body2" sx={{ fontSize: "0.9rem" }}>
                (51) 99999-9999
              </Typography>
            </Stack>

            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <EmailOutlined sx={{ fontSize: 20, color: "#00d4ff" }} />
              <Typography variant="body2" sx={{ fontSize: "0.9rem" }}>
                contato@buystore.com.br
              </Typography>
            </Stack>
          </Stack>

          {/* SEO Local */}
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.85rem",
              color: "#9e9e9e",
              maxWidth: "800px",
            }}
          >
            Conserto de iPhone em Santa Cruz do Sul | buyStore - Sua Loja Apple
            | Troca de Tela, Bateria e Reparo de iPhone, iPad, MacBook e Apple
            Watch | Produtos Apple Novos e Seminovos
          </Typography>

          {/* Copyright */}
          <Typography
            variant="body2"
            sx={{
              fontSize: "0.85rem",
              color: "#757575",
              pt: 2,
            }}
          >
            © {currentYear} buyStore - Todos os direitos reservados
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;
