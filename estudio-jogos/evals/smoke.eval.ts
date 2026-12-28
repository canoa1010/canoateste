import { defineEval, includes } from "@grok/agent-sdk/evals";

export default defineEval({
  tags: ["smoke"],
  description: "The studio answers a game request and can search GitHub assets.",
  cases: [
    {
      id: "ideias",
      description: "A short idea request gets game ideas.",
      async test(t) {
        await t.send(
          "Dê três ideias curtas para um jogo de minhoca controlada pelo mouse.",
        );
        t.succeeded();
        t.check(t.reply, includes(/minhoca|ideia|jogo/i));
      },
    },
    {
      id: "assets",
      description: "An asset request calls the GitHub search tool.",
      async test(t) {
        await t.send(
          "Busque repositórios públicos no GitHub com sprites 2D de licença livre para um jogo. Use a ferramenta de busca.",
        );
        t.succeeded();
        t.calledTool("buscar_assets_github");
      },
    },
  ],
});
