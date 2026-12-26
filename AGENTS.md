# Site pessoal

Uma página só, sem servidor e sem JavaScript no navegador. React e Vite geram o HTML pronto na publicação (`vite.config.ts`).

- **Projetos, tecnologias e contatos:** `src/conteudo.ts`.
- **Página e estilo:** `src/pagina.tsx` e `src/estilo.css`.
- **README.md:** é o perfil no GitHub. Não alimenta o site.

## Adicionar um projeto

Siga `docs/adicionar_projeto.md`.

## Antes do push

`npm run types && npm run lint && npm run format:check && npm test && npm run build`

O push na `main` publica na Vercel.
