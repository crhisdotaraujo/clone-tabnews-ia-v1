# AGENTS.md

## Comandos

```bash
npm install     # instala as dependências
npm run dev     # servidor de desenvolvimento (porta 3000)
npm run build   # build de produção
npm run start   # serve o build de produção
npm run lint    # verifica o código com o ESLint
npm run format  # formata os arquivos com o Prettier
npm run format:check  # verifica a formatação sem alterar os arquivos
npm test        # faz o build e roda os testes com o Vitest
```

## Convenções

- Usar o **Pages Router** (pasta `pages/`), e não o App Router, seguindo o curso TabNews.
- Não adicionar `"type": "commonjs"` ao `package.json` (o `npm init` coloca essa linha e ela quebra o build).
- Textos da interface e mensagens de commit em português.
