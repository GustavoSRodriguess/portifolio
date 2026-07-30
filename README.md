# Gustavo S. Rodrigues — Portfolio

Portfólio profissional bilíngue construído com React, TypeScript e vinext,
mantendo o Vite como toolchain de desenvolvimento e produção.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Validação

```bash
npm run lint
npm run build
```

O conteúdo editorial fica em `src/content.ts`. O idioma selecionado é persistido
no navegador e a página não depende da API do GitHub em runtime. O build gera o
entrypoint de servidor esperado pela hospedagem em `dist/server/index.js`.
