import { Fab, Tooltip } from "@mui/material";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { getGeneralQuoteLink } from "../utils/whatsapp";

/**
 * Botão Flutuante do WhatsApp
 * Fixo no canto inferior direito para acesso rápido
 */
const WhatsAppButton = () => {
  return (
    <Tooltip title="Fale conosco no WhatsApp" placement="left" arrow>
      <Fab
        color="primary"
        aria-label="WhatsApp"
        href={getGeneralQuoteLink()}
        target="_blank"
        sx={{
          position: "fixed",
          bottom: { xs: 20, md: 30 },
          right: { xs: 20, md: 30 },
          bgcolor: "#25d366",
          color: "#fff",
          width: { xs: 60, md: 70 },
          height: { xs: 60, md: 70 },
          zIndex: 1000,
          boxShadow: "0 4px 20px 0 rgba(37, 211, 102, 0.5)",
          "&:hover": {
            bgcolor: "#20ba5a",
            transform: "scale(1.1)",
            boxShadow: "0 6px 28px 0 rgba(37, 211, 102, 0.7)",
          },
          transition: "all 0.3s ease",
          // Animação de pulso
          animation: "pulse 2s infinite",
          "@keyframes pulse": {
            "0%": {
              boxShadow: "0 4px 20px 0 rgba(37, 211, 102, 0.5)",
            },
            "50%": {
              boxShadow: "0 4px 30px 0 rgba(37, 211, 102, 0.8)",
            },
            "100%": {
              boxShadow: "0 4px 20px 0 rgba(37, 211, 102, 0.5)",
            },
          },
        }}
      >
        <WhatsAppIcon sx={{ fontSize: { xs: 32, md: 38 } }} />
      </Fab>
    </Tooltip>
  );
};

export default WhatsAppButton;
