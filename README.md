# CMS dos sindicatos

Painel editorial em Payload CMS que atende três portais institucionais. O conteúdo é separado por site, e a publicação alimenta as interfaces públicas.

![Fluxo editorial dos três portais, baseado nas coleções e na integração do repositório.](docs/preview.webp)

<sub>Fluxo editorial dos três portais, baseado nas coleções e na integração do repositório.</sub>

[Radialistas do Pará](https://github.com/c7bc/sindicato-radialista) · [SINDESC-PA](https://github.com/c7bc/sindesc-pa) · [SITIBEGAM](https://github.com/c7bc/sitibegam)

## Estrutura

| Área | Código ou documentação |
| --- | --- |
| Configuração do CMS | [payload.config.ts](src/payload.config.ts) |
| Sites, posts, mídias e serviços | [Coleções](src/collections/) |
| Recebimento de formulários | [Contratos de envio](docs/FORM_SUBMISSIONS.md) |
| Dados e cache no frontend | [Integração](FRONTEND_INTEGRATION.md) e [revalidação](docs/REVALIDATION_WEBHOOK.md) |

## Desenvolvimento

Use Node.js 24.22.3 ou superior da série 24, pnpm e um PostgreSQL de desenvolvimento. Copie [.env.example](.env.example) para `.env` e defina a conexão e os segredos locais. Configure o armazenamento para testar uploads.

~~~sh
pnpm install --frozen-lockfile
pnpm payload migrate
pnpm dev
~~~

Abra `http://localhost:3000/admin`. As migrações preparam o banco vazio. Defina também `PREVIEW_SECRET` para testar a prévia de um rascunho com um usuário autenticado.

O repositório inclui testes de integração e de navegador. Execute pnpm test:int e pnpm test:e2e em um ambiente descartável configurado.

## Deploy

A Vercel usa `pnpm run ci` para migrar e compilar. Bancos com histórico de migração normal usam o CLI do Payload. O banco legado foi inicializado com schema push. O deploy preserva esse registro e aplica as migrações a partir de `20261127_200000_site_webhooks`, sem recriar o schema existente.

## Direitos

Projeto proprietário. O uso atende aos clientes contratantes, conforme os termos do projeto original.
