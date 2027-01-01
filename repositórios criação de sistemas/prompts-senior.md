# Pacote de Prompts Sênior — Cérebro de Criação de Sistemas

> Coleção de 100+ prompts prontos para criar sites, sistemas, logins, testes, visualizadores e ideias.
> Nível: sênior. Use como biblioteca de instruções para IA/LLM ou como checklist de projeto.

## Como usar
1. Copie o prompt desejado.
2. Preencha os campos entre `[colchetes]`.
3. Execute na sua IA de preferência.
4. Revise segurança, testes e acessibilidade antes de produção.

---

## 1. Sites e Landing Pages

1. **Landing SaaS**: "Crie uma landing page SaaS moderna com hero, features, pricing, FAQ e CTA. Stack: Next.js 14 + Tailwind + shadcn/ui. Dark mode, SEO completo, LCP < 2.5s."
2. **Portfólio dev**: "Portfólio pessoal com seções: hero, sobre, skills, projetos, blog, contato. Animações sutis (Framer Motion), responsive, deploy Vercel."
3. **E-commerce home**: "Home de e-commerce com carrossel de banners, categorias, produtos em destaque, newsletter. Acessibilidade WCAG 2.1 AA."
4. **Blog técnico**: "Blog com MDX, syntax highlight, TOC, busca, RSS, comentários (Giscus). Next.js + Contentlayer."
5. **Site institucional**: "Site institucional B2B com páginas: home, serviços, cases, equipe, contato. Formulário com validação e anti-spam."
6. **One-page scroll**: "One-page com scroll snap, seções animadas, parallax leve, menu sticky. Performance mobile-first."
7. **Docs site**: "Site de documentação tipo Docusaurus com search, versionamento, dark mode, i18n."
8. **Waitlist**: "Página de waitlist com contador, formulário email, compartilhamento social, OG image dinâmica."
9. **Pricing page**: "Página de preços com toggle mensal/anual, comparativo de planos, FAQ, badge 'popular'."
10. **404/500**: "Páginas de erro customizadas com ilustração, busca, links úteis, botão voltar."

## 2. Sistemas Web (CRUD / Admin)

11. **CRUD genérico**: "Gere CRUD completo (list/create/edit/delete) com tabela paginada, filtros, busca, modal de confirmação, toast. React + React Query + Zod."
12. **Dashboard admin**: "Dashboard com KPIs, gráficos (recharts), tabela de atividade, sidebar colapsável, tema dark/light."
13. **Kanban board**: "Board kanban drag-and-drop com colunas, cards, etiquetas, comentários, realtime (Supabase)."
14. **Gestão de tarefas**: "App de tarefas com projetos, tags, prioridades, datas, subtarefas, notificações."
15. **CRM básico**: "CRM com contatos, empresas, deals em pipeline, atividades, notas. RBAC por papel."
16. **ERP leve**: "Módulos: estoque, vendas, compras, financeiro. Relatórios CSV/PDF. Auditoria de alterações."
17. **Agendamento**: "Sistema de agendamento com calendário, disponibilidade, confirmação por email, lembretes."
18. **Helpdesk**: "Tickets com status, prioridade, SLA, atribuição, histórico, anexos, chat interno."
19. **CMS headless**: "CMS com editor rich-text, mídia, versionamento, preview, webhooks de publicação."
20. **Workflow builder**: "Editor visual de fluxos (nodes/edges) com condições, ações, execução assíncrona."

## 3. Autenticação e Login

21. **Login email/senha**: "Auth com email/senha, hash bcrypt, rate limit, lockout, reset de senha por email, verificação de email."
22. **OAuth social**: "Login social (Google, GitHub, Apple) via NextAuth/Auth.js, vinculação de contas, avatar."
23. **Magic link**: "Passwordless via magic link com expiração 15min, uso único, device fingerprint."
24. **MFA TOTP**: "MFA com TOTP (RFC 6238), códigos de backup, enforcement por papel."
25. **Passkeys/WebAuthn**: "Login com passkeys, registro multi-dispositivo, fallback para senha."
26. **JWT + refresh**: "Access token curto (15min) + refresh rotativo, revogação, blacklist Redis."
27. **RBAC**: "Controle de acesso por papéis e permissões granulares (resource:action). Middleware de autorização."
28. **Multi-tenant**: "Auth multi-tenant com isolamento por org, convites, troca de tenant, subdomínio."
29. **SSO SAML**: "SSO empresarial SAML 2.0 / OIDC com JIT provisioning."
30. **Auditoria de auth**: "Log de eventos de auth (login, logout, falha, troca de senha) com IP/UA e alertas."

## 4. Testes

31. **Unit tests**: "Escreva testes unitários com Vitest/Jest para funções puras e hooks. Coverage >= 80%."
32. **Component tests**: "Testes de componente com Testing Library: render, interações, acessibilidade."
33. **E2E Playwright**: "Suíte E2E cobrindo fluxos críticos: signup, login, checkout, CRUD. Page objects, fixtures."
34. **API integration**: "Testes de integração de API com supertest + DB de teste (Testcontainers)."
35. **Contract tests**: "Contract testing com Pact entre frontend e backend."
36. **Visual regression**: "Visual regression com Playwright screenshots + Percy/Chromatic."
37. **Load test**: "Teste de carga com k6: cenários de leitura/escrita, ramp-up, thresholds p95."
38. **Mutation testing**: "Mutation testing com Stryker para validar qualidade dos testes."
39. **Accessibility test**: "Testes de a11y com axe-core em E2E + lint eslint-plugin-jsx-a11y."
40. **Security test**: "DAST com OWASP ZAP, SAST com Semgrep, dependency scan."

## 5. Visualizador e Ideias de UI

41. **Design system**: "Crie design system com tokens (cor, espaço, tipo), componentes base, Storybook, docs."
42. **Component gallery**: "Galeria de componentes interativa com variações e props playground."
43. **Theme builder**: "Editor de temas (cores, radius, fonte) com preview ao vivo e export CSS vars."
44. **Icon set**: "Biblioteca de ícones SVG otimizados, sprite, tree-shakeable."
45. **Chart kit**: "Kit de gráficos reutilizáveis (bar, line, pie, area) com tema e responsividade."
46. **Form builder**: "Builder de formulários com drag-and-drop, validação, preview, export schema."
47. **Table advanced**: "Tabela com sort, filter, group, virtualização, export CSV/Excel, seleção em massa."
48. **Modal/dialog system**: "Sistema de modais empilháveis, focus trap, escape, portal."
49. **Toast/notification center**: "Centro de notificações com tipos, agrupamento, persistência, badge."
50. **Command palette**: "Command palette (Cmd+K) com busca fuzzy, ações, navegação."

## 6. Atualização e Manutenção

51. **Migração de framework**: "Plano de migração de Pages Router para App Router mantendo SEO e rotas."
52. **Upgrade de deps**: "Atualize dependências com codemods, testes de regressão, changelog."
53. **Refactor large file**: "Refatore arquivo > 500 linhas em módulos coesos com testes."
54. **Legacy cleanup**: "Remova código morto, deps não usadas, console.logs; reporte bundle size."
55. **DB migration**: "Migration segura com rollback, backfill em batches, feature flag."
56. **API versioning**: "Versione API (v1/v2) com deprecation headers e sunset date."
57. **Monorepo setup**: "Configure monorepo (Turborepo/pnpm) com shared packages e CI."
58. **CI/CD pipeline**: "Pipeline: lint, test, build, deploy preview, deploy prod com approvals."
59. **Observability**: "Adicione logs estruturados, tracing (OpenTelemetry), métricas (Prometheus)."
60. **Feature flags**: "Sistema de feature flags com targeting, rollout gradual, kill switch."

## 7. APIs e Backend

61. **REST API design**: "Projete REST API com recursos, paginação cursor, filtros, erros padronizados (RFC 7807)."
62. **GraphQL schema**: "Schema GraphQL com types, mutations, subscriptions, dataloaders, N+1 protection."
63. **tRPC router**: "Router tRPC end-to-end type-safe com Zod, middleware de auth."
64. **Webhook handler**: "Handler de webhooks com verificação de assinatura, idempotência, retry."
65. **Rate limiting**: "Rate limit por IP/user com token bucket, headers X-RateLimit-*."
66. **File upload**: "Upload de arquivos com presigned URLs (S3), validação de tipo/tamanho, virus scan."
67. **Search API**: "Busca full-text com Elasticsearch/Meilisearch, facets, highlighting, typo tolerance."
68. **Realtime**: "Realtime via WebSocket/SSE com rooms, presença, reconexão, backpressure."
69. **Queue/jobs**: "Fila de jobs (BullMQ) com retries, DLQ, prioridade, dashboard."
70. **Cache strategy**: "Estratégia de cache (Redis) com invalidação, stale-while-revalidate, tags."

## 8. DevOps e Infra

71. **Dockerfile otimizado**: "Dockerfile multi-stage, non-root, healthcheck, .dockerignore, scan Trivy."
72. **K8s manifests**: "Manifests K8s: deployment, service, ingress, HPA, probes, secrets."
73. **Terraform**: "Infra como código: VPC, DB, cache, app, DNS, certificados. Módulos reutilizáveis."
74. **Monitoring**: "Stack de observabilidade: Grafana, Prometheus, Loki, alertas PagerDuty."
75. **Backup/DR**: "Plano de backup com RPO/RTO, testes de restore, replica cross-region."
76. **CDN**: "Configuração CDN com cache rules, purge, image optimization."
77. **Secrets mgmt**: "Gestão de segredos com Vault/AWS SM, rotação, least privilege."
78. **Cost optimization**: "Análise de custos cloud, rightsizing, spot instances, budgets."
79. **IaC lint**: "Lint de IaC com tflint, checkov, tfsec no CI."
80. **Blue-green deploy**: "Deploy blue-green com health checks e rollback automático."

## 9. Segurança

81. **OWASP Top 10 review**: "Revisão de segurança contra OWASP Top 10 com relatório e fixes."
82. **CSP headers**: "Configure CSP, HSTS, X-Frame-Options, Permissions-Policy."
83. **Input validation**: "Validação de entrada com Zod em todas as fronteiras (client+server)."
84. **SQL injection prevention**: "Use queries parametrizadas/ORM; audite raw SQL."
85. **XSS prevention**: "Sanitização de HTML, escaping, Trusted Types."
86. **CSRF protection**: "Tokens CSRF double-submit + SameSite cookies."
87. **Secret scanning**: "Scan de segredos no repo (gitleaks) e pre-commit hook."
88. **Dependency audit**: "Audit de dependências (npm audit, Snyk) com auto-PR."
89. **Pen test checklist**: "Checklist de pentest: auth bypass, IDOR, SSRF, RCE."
90. **Privacy/GDPR**: "Conformidade LGPD/GDPR: consentimento, exportação, exclusão, DPO."

## 10. Performance e SEO

91. **Core Web Vitals**: "Otimize LCP, CLS, INP: imagens, fonts, code split, prefetch."
92. **Image optimization**: "Imagens responsivas com next/image, AVIF/WebP, lazy load, blur placeholder."
93. **Bundle analysis**: "Analise bundle (bundle-analyzer), tree-shaking, dynamic imports."
94. **Caching HTTP**: "Headers Cache-Control, ETag, stale-while-revalidate."
95. **DB performance**: "Índices, EXPLAIN, N+1, connection pooling, read replicas."
96. **SEO técnico**: "Meta tags, sitemap, robots, structured data (JSON-LD), canonical."
97. **A11y audit**: "Auditoria de acessibilidade: navegação teclado, screen reader, contraste."
98. **PWA**: "PWA com service worker, offline, install prompt, push notifications."
99. **Edge functions**: "Mover lógica para edge para menor latência global."
100. **Lighthouse CI**: "Lighthouse CI no pipeline com budgets e falha em regressão."

## 11. Ideias de Produto (bônus)

101. **Micro-SaaS**: "Ideia: gerador de contratos com templates e assinatura digital."
102. **AI assistant**: "Assistente de IA com RAG sobre docs do usuário, streaming, histórico."
103. **Analytics**: "Analytics privacy-first (Plausible-like) com eventos custom."
104. **Feedback widget**: "Widget de feedback in-app com screenshot e triagem automática."
105. **Changelog**: "Página de changelog com RSS, categorias, subscribers."
106. **Status page**: "Status page com health checks, incidentes, histórico de uptime."
107. **Referral program**: "Programa de indicação com links únicos e recompensas."
108. **Onboarding tour**: "Tour guiado (driver.js) com progresso e skip."
109. **Billing/Stripe**: "Integração Stripe: checkout, portal, webhooks, dunning, trials."
110. **Multi-language**: "i18n com next-intl, rotas localizadas, fallback."

---

## Template de Prompt Sênior (use como base)

```
Contexto: [descreva o produto e público]
Objetivo: [o que deve ser entregue]
Stack: [tecnologias]
Requisitos não-funcionais: performance, segurança, a11y, SEO
Entregáveis: código + testes + docs + deploy
Critérios de aceite: [lista mensurável]
Restrições: [orçamento, prazo, compatibilidade]
```

## Checklist de Qualidade (sênior)
- [ ] Testes automatizados (unit + integration + e2e)
- [ ] Lint + format + typecheck no CI
- [ ] Acessibilidade WCAG 2.1 AA
- [ ] Performance: LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] Segurança: OWASP Top 10, headers, secrets scan
- [ ] Observabilidade: logs, métricas, tracing
- [ ] Documentação: README, ADRs, API docs
- [ ] Deploy: preview + prod, rollback, feature flags

---
Gerado para o cérebro de criação de sistemas. Atualize e adicione seus próprios prompts.
