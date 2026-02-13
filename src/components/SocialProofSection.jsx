import {
  Box,
  Container,
  Typography,
  Paper,
  Avatar,
  Rating,
  Stack,
} from "@mui/material";
import FormatQuoteOutlined from "@mui/icons-material/FormatQuoteOutlined";
import PhoneIphoneOutlined from "@mui/icons-material/PhoneIphoneOutlined";
import WorkspacePremiumOutlined from "@mui/icons-material/WorkspacePremiumOutlined";
import AccessTimeOutlined from "@mui/icons-material/AccessTimeOutlined";

/**
 * Seção de Prova Social
 * Depoimentos de clientes e estatísticas de credibilidade
 * Layout Flexbox
 */
const SocialProofSection = () => {
  // Depoimentos de clientes
  const testimonials = [
    {
      name: "Maria Silva",
      avatar: "M",
      rating: 5,
      text: "Excelente atendimento! Trocaram a tela do meu iPhone 13 no mesmo dia e ficou perfeito. Recomendo muito!",
    },
    {
      name: "João Pedro",
      avatar: "J",
      rating: 5,
      text: "Melhor assistência Apple da região. Técnicos honestos, preço justo e garantia real. Já consertei 3 aparelhos com eles.",
    },
    {
      name: "Ana Costa",
      avatar: "A",
      rating: 5,
      text: "Meu MacBook molhou e achei que não tinha mais solução. A equipe recuperou tudo! Profissionais incríveis.",
    },
  ];

  // Estatísticas de credibilidade
  const stats = [
    {
      icon: <PhoneIphoneOutlined sx={{ fontSize: 40 }} />,
      number: "+2.000",
      label: "Aparelhos consertados",
    },
    {
      icon: <WorkspacePremiumOutlined sx={{ fontSize: 40 }} />,
      number: "5 Anos",
      label: "De experiência especializada",
    },
    {
      icon: <AccessTimeOutlined sx={{ fontSize: 40 }} />,
      number: "100%",
      label: "Clientes satisfeitos",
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
          O que nossos clientes dizem
        </Typography>

        {/* Avaliação 5 Estrelas */}
        <Stack
          spacing={1}
          sx={{
            alignItems: "center",
            mb: 6,
          }}
        >
          <Rating value={5} readOnly size="large" />
          <Typography
            variant="body1"
            sx={{
              fontSize: "1.1rem",
              color: "#666",
              fontWeight: 600,
            }}
          >
            Avaliação média: 5.0 estrelas
          </Typography>
        </Stack>

        {/* Depoimentos - Flexbox com Wrap */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
            mb: 8,
          }}
        >
          {testimonials.map((testimonial, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  md: "1 1 calc(33.333% - 16px)",
                },
                maxWidth: { md: "380px" },
                p: 4,
                borderRadius: 3,
                background: "linear-gradient(135deg, #1a1f3a 0%, #0f1226 100%)",
                border: "1px solid rgba(142, 153, 164, 0.2)",
                borderLeft: "3px solid #00d4ff",
                position: "relative",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: "0 8px 16px rgba(0, 212, 255, 0.2)",
                  borderColor: "#00d4ff",
                },
              }}
            >
              {/* Ícone de Aspas */}
              <FormatQuoteOutlined
                sx={{
                  position: "absolute",
                  top: 15,
                  right: 15,
                  fontSize: 40,
                  color: "rgba(142, 153, 164, 0.2)",
                }}
              />

              {/* Avatar e Nome */}
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#00d4ff",
                    color: "#0a0e27",
                    width: 50,
                    height: 50,
                    fontSize: "1.3rem",
                    fontWeight: 600,
                  }}
                >
                  {testimonial.avatar}
                </Avatar>
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: "1.1rem",
                      fontWeight: 600,
                      color: "#e0e6ed",
                    }}
                  >
                    {testimonial.name}
                  </Typography>
                  <Rating
                    value={testimonial.rating}
                    size="small"
                    readOnly
                    sx={{
                      "& .MuiRating-iconFilled": {
                        color: "#ffa726",
                      },
                    }}
                  />
                </Box>
              </Stack>

              {/* Depoimento */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.95rem",
                  color: "#8e99a4",
                  lineHeight: 1.7,
                  fontStyle: "italic",
                }}
              >
                "{testimonial.text}"
              </Typography>
            </Paper>
          ))}
        </Box>

        {/* Estatísticas - Flexbox */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            justifyContent: "center",
            py: 4,
            px: 2,
            bgcolor: "rgba(26, 31, 58, 0.5)",
            border: "1px solid rgba(142, 153, 164, 0.2)",
            borderRadius: 3,
          }}
        >
          {stats.map((stat, index) => (
            <Stack
              key={index}
              spacing={1}
              sx={{
                alignItems: "center",
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 calc(33.333% - 16px)",
                },
                minWidth: { xs: "auto", sm: "200px" },
              }}
            >
              {/* Ícone */}
              <Box sx={{ color: "#00d4ff" }}>{stat.icon}</Box>

              {/* Número */}
              <Typography
                variant="h4"
                sx={{
                  fontSize: { xs: "2rem", md: "2.5rem" },
                  fontWeight: 700,
                  color: "#e0e6ed",
                }}
              >
                {stat.number}
              </Typography>

              {/* Label */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "1rem",
                  color: "#8e99a4",
                  fontWeight: 500,
                  textAlign: "center",
                }}
              >
                {stat.label}
              </Typography>
            </Stack>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default SocialProofSection;
