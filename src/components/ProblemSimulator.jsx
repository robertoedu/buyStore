import { useState } from "react";
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
  MenuItem,
  Select,
  FormControl,
  TextField,
  Chip,
  Stepper,
  Step,
  StepLabel,
  Paper,
} from "@mui/material";
import PhoneIphoneOutlined from "@mui/icons-material/PhoneIphoneOutlined";
import BatteryAlertOutlined from "@mui/icons-material/BatteryAlertOutlined";
import PowerSettingsNewOutlined from "@mui/icons-material/PowerSettingsNewOutlined";
import WaterDamageOutlined from "@mui/icons-material/WaterDamageOutlined";
import BuildOutlined from "@mui/icons-material/BuildOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import { generateRepairQuote } from "../utils/whatsapp";

const steps = ["Problema", "Modelo", "Confirmação"];

/**
 * Simulador de Problema - Wizard com passos
 * UI tipo wizard melhora UX e conversão
 * Layout 100% Flexbox
 */
const ProblemSimulator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedProblems, setSelectedProblems] = useState([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [customProblem, setCustomProblem] = useState("");

  // Lista de problemas comuns
  const problems = [
    {
      id: "tela-quebrada",
      label: "Tela quebrada",
      icon: <PhoneIphoneOutlined />,
    },
    {
      id: "bateria",
      label: "Bateria descarregando rápido",
      icon: <BatteryAlertOutlined />,
    },
    { id: "nao-liga", label: "Não liga", icon: <PowerSettingsNewOutlined /> },
    { id: "molhou", label: "Molhou", icon: <WaterDamageOutlined /> },
    { id: "outro", label: "Outro problema", icon: <BuildOutlined /> },
  ];

  // Lista de modelos Apple
  const models = [
    "iPhone 15 Pro Max",
    "iPhone 15 Pro",
    "iPhone 15",
    "iPhone 14 Pro Max",
    "iPhone 14 Pro",
    "iPhone 14",
    "iPhone 13",
    "iPhone 12",
    "iPhone 11",
    "iPhone X/XS/XR",
    "iPhone SE",
    "iPad Pro",
    "iPad Air",
    "iPad",
    "MacBook Pro",
    "MacBook Air",
    "Apple Watch Series 9",
    "Apple Watch SE",
    "Apple Watch Ultra",
  ];

  // Handler para seleção múltipla de problemas
  const handleProblemToggle = (problemId) => {
    setSelectedProblems((prev) => {
      if (prev.includes(problemId)) {
        return prev.filter((id) => id !== problemId);
      } else {
        return [...prev, problemId];
      }
    });
  };

  // Remover um problema específico
  const handleRemoveProblem = (problemId) => {
    setSelectedProblems((prev) => prev.filter((id) => id !== problemId));
  };

  const handleQuoteRequest = () => {
    if (selectedProblems.length > 0 && selectedModel) {
      const problemLabels = selectedProblems.map(
        (id) => problems.find((p) => p.id === id)?.label,
      );

      let problemsText = problemLabels.join(", ");

      // Se tiver problema customizado, adiciona
      if (selectedProblems.includes("outro") && customProblem.trim()) {
        problemsText = problemLabels
          .filter((label) => label !== "Outro problema")
          .join(", ");
        if (problemsText) {
          problemsText += `, ${customProblem}`;
        } else {
          problemsText = customProblem;
        }
      }

      const link = generateRepairQuote(problemsText, selectedModel);
      window.open(link, "_blank");
    }
  };

  const showCustomField = selectedProblems.includes("outro");

  // Navegação entre passos
  const handleNext = () => {
    if (currentStep === 0 && selectedProblems.length === 0) return;
    if (currentStep === 1 && !selectedModel) return;
    if (currentStep < 2) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  // Validações de cada passo
  const canProceedStep0 = selectedProblems.length > 0;
  const canProceedStep1 = selectedModel !== "";

  // Gera preview da mensagem
  const generatePreviewMessage = () => {
    const problemLabels = selectedProblems.map(
      (id) => problems.find((p) => p.id === id)?.label,
    );

    let problemsText = problemLabels.join(", ");

    if (selectedProblems.includes("outro") && customProblem.trim()) {
      problemsText = problemLabels
        .filter((label) => label !== "Outro problema")
        .join(", ");
      if (problemsText) {
        problemsText += `, ${customProblem}`;
      } else {
        problemsText = customProblem;
      }
    }

    return `Olá! Gostaria de um orçamento para reparo de *${selectedModel}* com os seguintes problemas: ${problemsText}. Obrigado!`;
  };

  return (
    <Box
      sx={{
        bgcolor: "#0a0e27",
        py: { xs: 6, md: 10 },
        backgroundImage: `
          linear-gradient(rgba(0, 212, 255, 0.02) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 212, 255, 0.02) 1px, transparent 1px)
        `,
        backgroundSize: "50px 50px",
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={5} sx={{ alignItems: "center" }}>
          {/* Título da Seção */}
          <Typography
            variant="h3"
            sx={{
              fontSize: { xs: "1.8rem", md: "2.5rem" },
              fontWeight: 700,
              color: "#e0e6ed",
              textAlign: "center",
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
            Solicite seu Orçamento
          </Typography>

          {/* Stepper - Indicador de Progresso */}
          <Stepper
            activeStep={currentStep}
            sx={{
              width: "100%",
              maxWidth: "600px",
              "& .MuiStepLabel-root .Mui-completed": {
                color: "#00d4ff",
              },
              "& .MuiStepLabel-root .Mui-active": {
                color: "#00d4ff",
              },
              "& .MuiStepLabel-label": {
                color: "#8e99a4",
                fontWeight: 500,
              },
              "& .MuiStepLabel-label.Mui-active": {
                color: "#e0e6ed",
                fontWeight: 600,
              },
              "& .MuiStepLabel-label.Mui-completed": {
                color: "#8e99a4",
              },
            }}
          >
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Container do Wizard */}
          <Paper
            elevation={0}
            sx={{
              width: "100%",
              bgcolor: "rgba(19, 22, 45, 0.6)",
              backdropFilter: "blur(10px)",
              borderRadius: 3,
              border: "1px solid rgba(0, 212, 255, 0.2)",
              p: { xs: 3, md: 5 },
              minHeight: "400px",
            }}
          >
            {/* PASSO 0: Selecionar Problema(s) */}
            {currentStep === 0 && (
              <Stack spacing={4}>
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: "1.5rem",
                      fontWeight: 600,
                      color: "#e0e6ed",
                      mb: 1,
                    }}
                  >
                    Qual é o problema do seu aparelho?
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "0.95rem",
                      color: "#8e99a4",
                    }}
                  >
                    ✨ Você pode selecionar múltiplos problemas
                  </Typography>
                </Box>

                {/* Botões de Problemas */}
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 2,
                    justifyContent: "center",
                  }}
                >
                  {problems.map((problem) => (
                    <Button
                      key={problem.id}
                      variant={
                        selectedProblems.includes(problem.id)
                          ? "contained"
                          : "outlined"
                      }
                      onClick={() => handleProblemToggle(problem.id)}
                      startIcon={problem.icon}
                      sx={{
                        flex: { xs: "1 1 calc(50% - 8px)", sm: "0 1 auto" },
                        minWidth: { xs: "auto", sm: "180px" },
                        py: 2,
                        px: 3,
                        borderRadius: 2,
                        textTransform: "none",
                        fontSize: "1rem",
                        fontWeight: 500,
                        borderWidth: 2,
                        background: selectedProblems.includes(problem.id)
                          ? "linear-gradient(135deg, #1a1f3a 0%, #0f1226 100%)"
                          : "transparent",
                        borderColor: selectedProblems.includes(problem.id)
                          ? "#00d4ff"
                          : "rgba(142, 153, 164, 0.3)",
                        color: selectedProblems.includes(problem.id)
                          ? "#00d4ff"
                          : "#8e99a4",
                        "&:hover": {
                          borderWidth: 2,
                          borderColor: "#00d4ff",
                          background: selectedProblems.includes(problem.id)
                            ? "linear-gradient(135deg, #1a1f3a 0%, #13162d 100%)"
                            : "rgba(0, 212, 255, 0.1)",
                          transform: "translateY(-2px)",
                          boxShadow: selectedProblems.includes(problem.id)
                            ? "0 4px 20px rgba(0, 212, 255, 0.3)"
                            : "0 2px 10px rgba(0, 212, 255, 0.2)",
                        },
                        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                      }}
                    >
                      {problem.label}
                    </Button>
                  ))}
                </Box>

                {/* Chips dos problemas selecionados */}
                {selectedProblems.length > 0 && (
                  <Box
                    sx={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 1,
                      justifyContent: "center",
                      p: 2,
                      bgcolor: "rgba(0, 212, 255, 0.05)",
                      borderRadius: 2,
                      border: "1px solid rgba(0, 212, 255, 0.2)",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        width: "100%",
                        textAlign: "center",
                        mb: 1,
                        fontWeight: 600,
                        color: "#e0e6ed",
                      }}
                    >
                      Problemas selecionados:
                    </Typography>
                    {selectedProblems.map((problemId) => {
                      const problem = problems.find((p) => p.id === problemId);
                      return (
                        <Chip
                          key={problemId}
                          label={problem?.label}
                          onDelete={() => handleRemoveProblem(problemId)}
                          sx={{
                            bgcolor: "rgba(0, 212, 255, 0.15)",
                            color: "#00d4ff",
                            fontWeight: 600,
                            border: "1px solid rgba(0, 212, 255, 0.3)",
                            "& .MuiChip-deleteIcon": {
                              color: "rgba(255, 255, 255, 0.7)",
                              "&:hover": {
                                color: "#fff",
                              },
                            },
                          }}
                        />
                      );
                    })}
                  </Box>
                )}

                {/* Campo customizado para "Outro problema" */}
                {showCustomField && (
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    placeholder="Descreva o problema do seu aparelho para o técnico..."
                    value={customProblem}
                    onChange={(e) => setCustomProblem(e.target.value)}
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: 2,
                        color: "#e0e6ed",
                        "& fieldset": {
                          borderWidth: 2,
                          borderColor: "rgba(142, 153, 164, 0.3)",
                        },
                        "&:hover fieldset": {
                          borderColor: "#00d4ff",
                        },
                        "&.Mui-focused fieldset": {
                          borderColor: "#00d4ff",
                        },
                      },
                      "& .MuiInputBase-input::placeholder": {
                        color: "#8e99a4",
                        opacity: 0.7,
                      },
                    }}
                  />
                )}
              </Stack>
            )}

            {/* PASSO 1: Selecionar Modelo */}
            {currentStep === 1 && (
              <Stack spacing={4}>
                <Box>
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: "1.5rem",
                      fontWeight: 600,
                      color: "#e0e6ed",
                      mb: 1,
                    }}
                  >
                    Qual é o modelo do seu aparelho?
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "0.95rem",
                      color: "#8e99a4",
                    }}
                  >
                    Selecione o modelo exato para um orçamento preciso
                  </Typography>
                </Box>

                <FormControl fullWidth>
                  <Select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    displayEmpty
                    sx={{
                      borderRadius: 2,
                      color: "#e0e6ed",
                      fontSize: "1.1rem",
                      "& .MuiOutlinedInput-notchedOutline": {
                        borderWidth: 2,
                        borderColor: "rgba(142, 153, 164, 0.3)",
                      },
                      "&:hover .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#00d4ff",
                      },
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                        borderColor: "#00d4ff",
                      },
                      "& .MuiSvgIcon-root": {
                        color: "#8e99a4",
                      },
                    }}
                  >
                    <MenuItem value="" disabled>
                      Escolha seu modelo
                    </MenuItem>
                    {models.map((model) => (
                      <MenuItem key={model} value={model}>
                        {model}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                {/* Preview dos problemas selecionados */}
                <Box
                  sx={{
                    p: 2,
                    bgcolor: "rgba(0, 212, 255, 0.05)",
                    borderRadius: 2,
                    border: "1px solid rgba(0, 212, 255, 0.2)",
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      fontWeight: 600,
                      color: "#8e99a4",
                      mb: 1,
                    }}
                  >
                    Problemas selecionados:
                  </Typography>
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                    {selectedProblems.map((problemId) => {
                      const problem = problems.find((p) => p.id === problemId);
                      return (
                        <Chip
                          key={problemId}
                          label={problem?.label}
                          size="small"
                          sx={{
                            bgcolor: "rgba(0, 212, 255, 0.15)",
                            color: "#00d4ff",
                            fontWeight: 500,
                            border: "1px solid rgba(0, 212, 255, 0.3)",
                          }}
                        />
                      );
                    })}
                  </Box>
                </Box>
              </Stack>
            )}

            {/* PASSO 2: Confirmação e Envio */}
            {currentStep === 2 && (
              <Stack spacing={4} sx={{ alignItems: "center" }}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography
                    variant="h5"
                    sx={{
                      fontSize: "1.5rem",
                      fontWeight: 600,
                      color: "#e0e6ed",
                      mb: 1,
                    }}
                  >
                    Confirme seu orçamento
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      fontSize: "0.95rem",
                      color: "#8e99a4",
                    }}
                  >
                    Esta mensagem será enviada via WhatsApp
                  </Typography>
                </Box>

                {/* Preview da Mensagem */}
                <Paper
                  elevation={0}
                  sx={{
                    width: "100%",
                    p: 3,
                    bgcolor: "rgba(10, 14, 39, 0.8)",
                    borderRadius: 2,
                    border: "2px solid rgba(0, 212, 255, 0.3)",
                  }}
                >
                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "Roboto Mono, monospace",
                      fontSize: "0.95rem",
                      color: "#e0e6ed",
                      lineHeight: 1.8,
                      whiteSpace: "pre-wrap",
                    }}
                  >
                    {generatePreviewMessage()}
                  </Typography>
                </Paper>

                {/* Botão de Envio WhatsApp */}
                <Button
                  variant="contained"
                  size="large"
                  onClick={handleQuoteRequest}
                  startIcon={<WhatsAppIcon />}
                  sx={{
                    bgcolor: "#25d366",
                    color: "#fff",
                    py: 2.5,
                    px: 5,
                    fontSize: "1.2rem",
                    fontWeight: 600,
                    borderRadius: 2,
                    textTransform: "none",
                    boxShadow: "0 4px 14px 0 rgba(37, 211, 102, 0.39)",
                    "&:hover": {
                      bgcolor: "#20ba5a",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 20px 0 rgba(37, 211, 102, 0.5)",
                    },
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    animation: "pulse 2s ease-in-out infinite",
                    "@keyframes pulse": {
                      "0%, 100%": {
                        boxShadow: "0 4px 14px 0 rgba(37, 211, 102, 0.39)",
                      },
                      "50%": {
                        boxShadow: "0 6px 20px 0 rgba(37, 211, 102, 0.6)",
                      },
                    },
                  }}
                >
                  Enviar Orçamento via WhatsApp
                </Button>
              </Stack>
            )}
          </Paper>

          {/* Botões de Navegação */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
              maxWidth: "600px",
              gap: 2,
            }}
          >
            <Button
              variant="outlined"
              size="large"
              onClick={handleBack}
              disabled={currentStep === 0}
              startIcon={<ArrowBackIcon />}
              sx={{
                flex: 1,
                py: 1.5,
                borderRadius: 2,
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: 600,
                borderWidth: 2,
                borderColor: "rgba(142, 153, 164, 0.3)",
                color: "#8e99a4",
                "&:hover": {
                  borderWidth: 2,
                  borderColor: "#00d4ff",
                  bgcolor: "rgba(0, 212, 255, 0.1)",
                  color: "#00d4ff",
                },
                "&:disabled": {
                  borderColor: "rgba(142, 153, 164, 0.1)",
                  color: "rgba(142, 153, 164, 0.3)",
                },
                transition: "all 0.3s ease",
              }}
            >
              Voltar
            </Button>

            {currentStep < 2 && (
              <Button
                variant="contained"
                size="large"
                onClick={handleNext}
                disabled={
                  (currentStep === 0 && !canProceedStep0) ||
                  (currentStep === 1 && !canProceedStep1)
                }
                endIcon={<ArrowForwardIcon />}
                sx={{
                  flex: 1,
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: "none",
                  fontSize: "1rem",
                  fontWeight: 600,
                  bgcolor: "#00d4ff",
                  color: "#0a0e27",
                  "&:hover": {
                    bgcolor: "#00b8e6",
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 20px rgba(0, 212, 255, 0.4)",
                  },
                  "&:disabled": {
                    bgcolor: "rgba(142, 153, 164, 0.2)",
                    color: "rgba(142, 153, 164, 0.5)",
                  },
                  transition: "all 0.3s ease",
                }}
              >
                Próximo
              </Button>
            )}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default ProblemSimulator;
