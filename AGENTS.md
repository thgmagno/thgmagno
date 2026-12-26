# Site pessoal

Uma página só, sem servidor e sem JavaScript no navegador. React e Vite geram o HTML pronto na publicação (`vite.config.ts`).

- **Projetos, tecnologias e contatos:** `src/conteudo.ts`.
- **Página e estilo:** `src/pagina.tsx` e `src/estilo.css`.
- **README.md:** é o perfil no GitHub. Não alimenta o site.

## Incluir um projeto

1. Capture a tela do app em 390 px de largura, corte em 3:5 e salve em `public/projetos` como WebP de 600 x 1000.
2. Acrescente o projeto em `src/conteudo.ts`, com as cores dele. Os testes conferem a imagem e o contraste.

## Antes do push

`npm run types && npm run lint && npm run format:check && npm test && npm run build`

O push na `main` publica na Vercel.
