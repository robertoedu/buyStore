import { Box, CssBaseline } from "@mui/material";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProblemSimulator from "./components/ProblemSimulator";
import HowItWorksSection from "./components/HowItWorksSection";
import ServicesSection from "./components/ServicesSection";
import ProductsSection from "./components/ProductsSection";
import TechnicianSection from "./components/TechnicianSection";
import DifferentialsSection from "./components/DifferentialsSection";
import SocialProofSection from "./components/SocialProofSection";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

/**
 * Landing Page - buyStore
 * SUA LOJA APPLE EM SANTA CRUZ
 *
 * Estrutura 100% Flexbox (sem Grid)
 * Layout responsivo mobile-first
 * Design moderno com cores vibrantes
 */
function App() {
  return (
    <>
      {/* CssBaseline: normaliza estilos entre navegadores */}
      <CssBaseline />

      {/* Container principal da landing page */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: "100vh",
          bgcolor: "#ffffff",
          scrollBehavior: "smooth",
        }}
      >
        {/* 🔝 Header fixo que acompanha o scroll */}
        <Header />

        {/* 1️⃣ Hero Section - Primeira impressão */}
        <HeroSection />

        {/* 2️⃣ Simulador de Problema - Diferencial interativo com seleção múltipla */}
        <ProblemSimulator />

        {/* 3️⃣ Como Funciona - Remove objeções do processo */}
        <HowItWorksSection id="como-funciona" />

        {/* 4️⃣ Serviços Oferecidos */}
        <ServicesSection id="servicos" />

        {/* 5️⃣ Venda de Produtos Apple */}
        <ProductsSection id="produtos" />

        {/* 6️⃣ Técnico Especializado e Certificado */}
        <TechnicianSection />

        {/* 7️⃣ Diferenciais da Empresa */}
        <DifferentialsSection />

        {/* 8️⃣ Prova Social e Depoimentos */}
        <SocialProofSection />

        {/* 9️⃣ CTA Final */}
        <FinalCTA />

        {/* 🔟 Rodapé com SEO Local */}
        <Footer />

        {/* Botão Flutuante do WhatsApp */}
        <WhatsAppButton />
      </Box>
    </>
  );
}

export default App;
