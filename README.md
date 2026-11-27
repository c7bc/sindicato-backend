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

Use Node.js 22, pnpm e um ambiente de teste com PostgreSQL e armazenamento conforme [.env.example](.env.example). Configure os serviços antes de iniciar o CMS.

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

O repositório inclui testes de integração e de navegador. Execute pnpm test:int e pnpm test:e2e em um ambiente descartável configurado.

## Direitos

Projeto proprietário. O uso atende aos clientes contratantes, conforme os termos do projeto original.
