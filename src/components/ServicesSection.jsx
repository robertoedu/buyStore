import { Box, Container, Typography, Paper, Chip } from "@mui/material";
import PhoneIphoneOutlinedIcon from "@mui/icons-material/PhoneIphoneOutlined";
import BatteryChargingFullOutlinedIcon from "@mui/icons-material/BatteryChargingFullOutlined";
import DeveloperBoardOutlinedIcon from "@mui/icons-material/DeveloperBoardOutlined";
import UsbOutlinedIcon from "@mui/icons-material/UsbOutlined";
import SystemUpdateAltOutlinedIcon from "@mui/icons-material/SystemUpdateAltOutlined";
import WaterDamageOutlinedIcon from "@mui/icons-material/WaterDamageOutlined";

/**
 * Seção de Serviços Técnicos
 * Cards com visual profissional e ícones outline
 */
const ServicesSection = ({ id }) => {
  // Lista de serviços técnicos especializados
  const services = [
    {
      icon: <PhoneIphoneOutlinedIcon sx={{ fontSize: 36, strokeWidth: 0.5 }} />,
      title: "Troca de Tela",
      description:
        "Substituição de displays originais ou premium com garantia e instalação profissional.",
      time: "45-60min",
    },
    {
      icon: (
        <BatteryChargingFullOutlinedIcon
          sx={{ fontSize: 36, strokeWidth: 0.5 }}
        />
      ),
      title: "Troca de Bateria",
      description:
        "Baterias certificadas que devolvem a autonomia do seu aparelho Apple.",
      time: "30-45min",
    },
    {
      icon: (
        <DeveloperBoardOutlinedIcon sx={{ fontSize: 36, strokeWidth: 0.5 }} />
      ),
      title: "Reparo de Placa",
      description:
        "Microsolda e reparo de componentes da placa-mãe com técnicos especializados.",
      time: "2-4h",
    },
    {
      icon: <UsbOutlinedIcon sx={{ fontSize: 36, strokeWidth: 0.5 }} />,
      title: "Conector de Carga",
      description:
        "Conserto do conector Lightning ou USB-C que não carrega ou não reconhece cabo.",
      time: "40-60min",
    },
    {
      icon: (
        <SystemUpdateAltOutlinedIcon sx={{ fontSize: 36, strokeWidth: 0.5 }} />
      ),
      title: "Atualização e Formatação",
      description:
        "Instalação de sistema operacional, limpeza e otimização para melhor desempenho.",
      time: "1-2h",
    },
    {
      icon: <WaterDamageOutlinedIcon sx={{ fontSize: 36, strokeWidth: 0.5 }} />,
      title: "Recuperação Pós-Água",
      description:
        "Tratamento especializado para aparelhos que tiveram contato com líquidos.",
      time: "3-6h",
    },
  ];

  return (
    <Box
      id={id}
      sx={{
        bgcolor: "#0f1226",
        py: { xs: 6, md: 10 },
        position: "relative",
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
            mb: 1,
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
          Serviços Especializados
        </Typography>

        <Typography
          variant="overline"
          sx={{
            display: "block",
            textAlign: "center",
            fontFamily: "'Roboto Mono', monospace",
            fontSize: "0.7rem",
            letterSpacing: "2px",
            color: "#00d4ff",
            opacity: 0.7,
            mb: 2,
          }}
        >
          [ Reparo Técnico Certificado ]
        </Typography>

        <Typography
          variant="body1"
          sx={{
            fontSize: { xs: "1rem", md: "1.1rem" },
            color: "#8e99a4",
            textAlign: "center",
            mb: 6,
            maxWidth: "700px",
            mx: "auto",
          }}
        >
          Atendemos todos os produtos Apple com excelência e garantia
        </Typography>

        {/* Cards de Serviços - Flexbox com Wrap */}
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            gap: 3,
            justifyContent: "center",
          }}
        >
          {services.map((service, index) => (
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
                p: 3.5,
                borderRadius: 2,
                background: "linear-gradient(145deg, #1a1f3a 0%, #0f1226 100%)",
                border: "1px solid rgba(0, 212, 255, 0.15)",
                borderLeft: "3px solid #00d4ff",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 12px 24px rgba(0, 212, 255, 0.15)",
                  borderColor: "rgba(0, 212, 255, 0.4)",
                  background:
                    "linear-gradient(145deg, #1f2442 0%, #13162d 100%)",
                  "& .service-icon": {
                    color: "#00d4ff",
                    transform: "scale(1.1)",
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
                  background:
                    "linear-gradient(90deg, transparent, #00d4ff, transparent)",
                  opacity: 0,
                  transition: "opacity 0.3s ease",
                },
              }}
            >
              {/* Ícone do Serviço */}
              <Box
                className="service-icon"
                sx={{
                  color: "rgba(0, 212, 255, 0.7)",
                  mb: 2,
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
              >
                {service.icon}
              </Box>

              {/* Título do Serviço */}
              <Typography
                variant="h6"
                sx={{
                  fontSize: "1.2rem",
                  fontWeight: 600,
                  color: "#e0e6ed",
                  mb: 1,
                }}
              >
                {service.title}
              </Typography>

              {/* Badge de Tempo */}
              <Chip
                label={service.time}
                size="small"
                sx={{
                  mb: 2,
                  fontFamily: "'Roboto Mono', monospace",
                  fontSize: "0.7rem",
                  bgcolor: "rgba(102, 187, 106, 0.15)",
                  color: "#66bb6a",
                  border: "1px solid rgba(102, 187, 106, 0.3)",
                  height: "20px",
                }}
              />

              {/* Descrição */}
              <Typography
                variant="body2"
                sx={{
                  fontSize: "0.9rem",
                  color: "#8e99a4",
                  lineHeight: 1.6,
                }}
              >
                {service.description}
              </Typography>
            </Paper>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default ServicesSection;
