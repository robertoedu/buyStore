import { useState, useEffect } from "react";
import { AppBar, Toolbar, Container, Button, Box, Stack } from "@mui/material";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import { getGeneralQuoteLink } from "../utils/whatsapp";

/**
 * Header técnico fixo com scroll effect
 * Visual escuro e minimalista
 */
const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(15, 18, 38, 0.95)",
        backdropFilter: "blur(20px) saturate(180%)",
        transition: "all 0.3s ease-in-out",
        borderBottom: "1px solid rgba(0, 212, 255, 0.2)",
        boxShadow: scrolled ? "0 4px 30px rgba(0, 0, 0, 0.5)" : "none",
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            minHeight: { xs: "64px", md: "70px" },
          }}
        >
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                color: "#e0e6ed",
                fontSize: { xs: "1.3rem", md: "1.8rem" },
                fontWeight: 700,
                letterSpacing: "-0.02em",
                transition: "all 0.3s ease",
                position: "relative",
                "&:hover": {
                  color: "#00d4ff",
                },
                "&::after": {
                  content: '"■"',
                  color: "#00d4ff",
                  fontSize: "0.6rem",
                  marginLeft: "4px",
                  animation: "blink 2s infinite",
                },
                "@keyframes blink": {
                  "0%, 50%, 100%": { opacity: 1 },
                  "25%, 75%": { opacity: 0.3 },
                },
              }}
            >
              buyStore
            </Box>
          </Box>

          {/* Menu / CTAs */}
          <Stack
            direction="row"
            spacing={{ xs: 1, md: 2 }}
            sx={{ alignItems: "center" }}
          >
            <Button
              variant="outlined"
              size="small"
              href="#servicos"
              sx={{
                display: { xs: "none", sm: "flex" },
                color: "#00d4ff",
                borderColor: "rgba(0, 212, 255, 0.3)",
                textTransform: "none",
                fontWeight: 500,
                borderRadius: 1,
                fontSize: "0.9rem",
                "&:hover": {
                  borderColor: "#00d4ff",
                  bgcolor: "rgba(0, 212, 255, 0.1)",
                  boxShadow: "0 0 15px rgba(0, 212, 255, 0.2)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Serviços
            </Button>

            <Button
              variant="outlined"
              size="small"
              href="#produtos"
              sx={{
                display: { xs: "none", sm: "flex" },
                color: "#00d4ff",
                borderColor: "rgba(0, 212, 255, 0.3)",
                textTransform: "none",
                fontWeight: 500,
                borderRadius: 1,
                fontSize: "0.9rem",
                "&:hover": {
                  borderColor: "#00d4ff",
                  bgcolor: "rgba(0, 212, 255, 0.1)",
                  boxShadow: "0 0 15px rgba(0, 212, 255, 0.2)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Produtos
            </Button>

            <Button
              variant="contained"
              size="small"
              startIcon={<PhoneOutlinedIcon />}
              href={getGeneralQuoteLink()}
              target="_blank"
              sx={{
                background: "rgba(0, 212, 255, 0.15)",
                border: "1px solid rgba(0, 212, 255, 0.5)",
                color: "#00d4ff",
                px: { xs: 2, md: 3 },
                py: 1,
                fontWeight: 600,
                borderRadius: 1,
                textTransform: "none",
                boxShadow: "0 0 10px rgba(0, 212, 255, 0.2)",
                "&:hover": {
                  background: "rgba(0, 212, 255, 0.25)",
                  border: "1px solid #00d4ff",
                  transform: "translateY(-2px)",
                  boxShadow: "0 0 20px rgba(0, 212, 255, 0.4)",
                },
                transition: "all 0.3s ease",
              }}
            >
              <Box sx={{ display: { xs: "none", sm: "block" } }}>Contato</Box>
              <Box sx={{ display: { xs: "block", sm: "none" } }}>Falar</Box>
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
