import {
  Box,
  Container,
  Typography,
  Paper,
  Chip,
  Button,
  Stack,
} from "@mui/material";
import PhoneIphoneOutlined from "@mui/icons-material/PhoneIphoneOutlined";
import WatchOutlined from "@mui/icons-material/WatchOutlined";
import HeadphonesOutlined from "@mui/icons-material/HeadphonesOutlined";
import CableOutlined from "@mui/icons-material/CableOutlined";
import CheckCircleOutline from "@mui/icons-material/CheckCircleOutline";
import { getBuyProductLink } from "../utils/whatsapp";

/**
 * Seção de Venda de Produtos
 * Layout Flexbox para cards de produtos com selos de qualidade
 */
const ProductsSection = ({ id }) => {
  // Lista de produtos disponíveis
  const products = [
    {
      icon: <PhoneIphoneOutlined sx={{ fontSize: 50 }} />,
      title: "iPhones Novos",
      description:
        "Modelos mais recentes com nota fiscal e garantia Apple oficial.",
      badge: "Originais",
      badgeColor: "#00BCD4",
    },
    {
      icon: <PhoneIphoneOutlined sx={{ fontSize: 50 }} />,
      title: "iPhones Seminovos",
      description: "Aparelhos revisados, testados e com garantia de 90 dias.",
      badge: "Revisados",
      badgeColor: "#4CAF50",
    },
    {
      icon: <WatchOutlined sx={{ fontSize: 50 }} />,
      title: "Apple Watch",
      description: "Series 9, SE e Ultra disponíveis. Novos e seminovos.",
      badge: "Diversos modelos",
      badgeColor: "#FF9800",
    },
    {
      icon: <HeadphonesOutlined sx={{ fontSize: 50 }} />,
      title: "AirPods",
      description: "AirPods Pro, AirPods Max e modelos tradicionais.",
      badge: "Em estoque",
      badgeColor: "#9C27B0",
    },
    {
      icon: <CableOutlined sx={{ fontSize: 50 }} />,
      title: "Acessórios Premium",
      description: "Carregadores, capas, películas e cabos originais Apple.",
      badge: "Qualidade garantida",
      badgeColor: "#00BCD4",
    },
  ];

  return (
    <Box
      id={id}
      sx={{
        bgcolor: "#13162d",
        py: { xs: 6, md: 10 },
        backgroundImage: `url('/pcb-pattern.svg')`,
        backgroundSize: "200px 200px",
        backgroundRepeat: "repeat",
        position: "relative",
        "&::before": {
          content: '""',
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(135deg, rgba(19, 22, 45, 0.95) 0%, rgba(10, 14, 39, 0.90) 100%)",
          zIndex: 0,
        },
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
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
          Compre Produtos Apple
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "1rem", md: "1.1rem" },
            color: "#8e99a4",
            textAlign: "center",
            mb: 1,
            maxWidth: "700px",
            mx: "auto",
          }}
        >
          Novos, seminovos e acessórios com garantia e qualidade
        </Typography>

        {/* Selos de Qualidade */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            mb: 6,
          }}
        >
          <Chip
            icon={<CheckCircleOutline sx={{ color: "#66bb6a !important" }} />}
            label="Garantia nos aparelhos seminovos"
            sx={{
              bgcolor: "rgba(102, 187, 106, 0.1)",
              color: "#66bb6a",
              fontWeight: 600,
              py: 2.5,
              px: 1,
              fontSize: "0.9rem",
              border: "1px solid rgba(102, 187, 106, 0.3)",
            }}
          />
          <Chip
            icon={<CheckCircleOutline sx={{ color: "#00d4ff !important" }} />}
            label="Produtos revisados e testados"
            sx={{
              bgcolor: "rgba(0, 212, 255, 0.1)",
              color: "#00d4ff",
              fontWeight: 600,
              py: 2.5,
              px: 1,
              fontSize: "0.9rem",
              border: "1px solid rgba(0, 212, 255, 0.3)",
            }}
          />
        </Stack>

        {/* Cards de Produtos - Flexbox com Wrap */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
            mb: 5,
          }}
        >
          {products.map((product, index) => (
            <Paper
              key={index}
              elevation={0}
              sx={{
                flex: {
                  xs: "1 1 100%",
                  sm: "1 1 calc(50% - 12px)",
                  md: "1 1 calc(33.333% - 16px)",
                },
                maxWidth: { md: "350px" },
                p: 4,
                borderRadius: 3,
                background: "linear-gradient(135deg, #1a1f3a 0%, #0f1226 100%)",
                border: "1px solid rgba(142, 153, 164, 0.2)",
                borderLeft: `3px solid ${product.badgeColor}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                position: "relative",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: `0 12px 24px ${product.badgeColor}40`,
                  borderColor: product.badgeColor,
                  borderLeftWidth: "3px",
                },
              }}
            >
              {/* Badge no topo */}
              <Chip
                label={product.badge}
                size="small"
                sx={{
                  position: "absolute",
                  top: 15,
                  right: 15,
                  bgcolor: product.badgeColor,
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                }}
              />

              {/* Ícone do Produto */}
              <Box
                sx={{
                  color: "#8e99a4",
                  mb: 2,
                  mt: 1,
                }}
              >
                {product.icon}
              </Box>

              {/* Título do Produto */}
              <Typography
                variant="h6"
                sx={{
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  color: "#e0e6ed",
                  mb: 1.5,
                }}
              >
                {product.title}
              </Typography>

              {/* Descrição */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.95rem",
                  color: "#8e99a4",
                  lineHeight: 1.6,
                  mb: 3,
                }}
              >
                {product.description}
              </Typography>

              {/* Botão de contato */}
              <Button
                variant="outlined"
                size="small"
                href={getBuyProductLink(product.title)}
                target="_blank"
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderWidth: 2,
                  borderRadius: 2,
                  borderColor: "#00d4ff",
                  color: "#00d4ff",
                  "&:hover": {
                    borderWidth: 2,
                    borderColor: "#00d4ff",
                    bgcolor: "rgba(0, 212, 255, 0.1)",
                  },
                }}
              >
                Ver disponibilidade
              </Button>
            </Paper>
          ))}
        </Box>

        {/* CTA Principal da Seção */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 4,
          }}
        >
          <Button
            variant="contained"
            size="large"
            href={getBuyProductLink("comprar produtos Apple")}
            target="_blank"
            sx={{
              bgcolor: "#00d4ff",
              color: "#0a0e27",
              px: 5,
              py: 1.5,
              fontSize: "1.1rem",
              fontWeight: 600,
              borderRadius: 2,
              textTransform: "none",
              boxShadow: "0 4px 14px 0 rgba(0, 212, 255, 0.39)",
              "&:hover": {
                bgcolor: "#00b8e6",
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px 0 rgba(0, 212, 255, 0.5)",
              },
              transition: "all 0.3s ease",
            }}
          >
            Consultar Estoque Completo
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default ProductsSection;
