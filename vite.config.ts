import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { defineConfig } from 'vite';
import { Pagina } from './src/pagina.tsx';

export default defineConfig({
  plugins: [
    {
      // A página vai pronta no HTML: o navegador não baixa React nem script algum.
      name: 'pagina-pronta',
      transformIndexHtml: (html) =>
        html.replace(
          '<!-- pagina -->',
          renderToStaticMarkup(createElement(Pagina)),
        ),
    },
  ],
  build: { assetsInlineLimit: 0 },
});
