/**
 * Utilitário para gerar links do WhatsApp com mensagens pré-preenchidas
 * 
 * Número do WhatsApp da assistência técnica (ajuste conforme necessário)
 */

const WHATSAPP_NUMBER = '5551999999999'; // Ajustar com o número real da assistência

/**
 * Gera link do WhatsApp com mensagem personalizada
 * @param {string} message - Mensagem pré-preenchida
 * @returns {string} URL do WhatsApp
 */
export const generateWhatsAppLink = (message) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
};

/**
 * Gera mensagem para orçamento de conserto
 * @param {string} problem - Problema selecionado
 * @param {string} model - Modelo do aparelho
 * @returns {string} URL do WhatsApp com mensagem
 */
export const generateRepairQuote = (problem, model) => {
  const message = `Olá! Preciso de um orçamento para:\n\n📱 Aparelho: ${model}\n⚠️ Problema: ${problem}\n\nQuando posso levar para análise?`;
  return generateWhatsAppLink(message);
};

/**
 * Mensagem padrão para solicitar orçamento geral
 */
export const getGeneralQuoteLink = () => {
  const message = `Olá! Gostaria de solicitar um orçamento para conserto de produtos Apple. Podem me ajudar?`;
  return generateWhatsAppLink(message);
};

/**
 * Mensagem para compra de produtos
 */
export const getBuyProductLink = (productType) => {
  const message = `Olá! Tenho interesse em ${productType}. Quais modelos vocês têm disponíveis?`;
  return generateWhatsAppLink(message);
};

/**
 * Mensagem para falar com técnico
 */
export const getTechnicianLink = () => {
  const message = `Olá! Preciso falar com um técnico especializado em produtos Apple.`;
  return generateWhatsAppLink(message);
};
