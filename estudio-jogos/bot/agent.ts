import { defineAgent } from "@grok/agent-sdk";

export default defineAgent({
  name: "estudio-jogos",
  description:
    "Estúdio de criação de jogos. Valida o projeto, modela, texturiza, dá ideias, corrige erros, busca assets no GitHub e melhora história e construção.",
  model: {
    id: "grok-4.7",
    params: [
      { id: "reasoning_effort", value: "high" },
      { id: "fast", value: "true" },
    ],
  },
  hosting: {
    egressDomains: ["api.github.com"],
  },
});
