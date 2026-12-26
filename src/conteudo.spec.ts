import { existsSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { projetos } from './conteudo.ts';
import { Pagina } from './pagina.tsx';

function luz(cor: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(cor.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(a: string, b: string) {
  const [claro, escuro] = [luz(a), luz(b)].sort((x, y) => y - x);
  return (claro + 0.05) / (escuro + 0.05);
}

describe.each(projetos)('$nome', (p) => {
  it('tem imagem e link seguro', () => {
    expect(existsSync(`public/projetos/${p.imagem}`)).toBe(true);
    expect(p.link).toMatch(/^https:\/\//);
  });

  it('tem texto legível sobre as cores', () => {
    expect(contraste(p.fundo, p.texto)).toBeGreaterThanOrEqual(4.5);
    expect(contraste(p.botao, p.textoBotao)).toBeGreaterThanOrEqual(4.5);
  });
});

it('a página mostra todos os projetos, sem script', () => {
  const html = renderToStaticMarkup(createElement(Pagina));
  for (const p of projetos) expect(html).toContain(p.link);
  expect(html).not.toContain('<script');
});
