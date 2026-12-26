export interface Projeto {
  nome: string;
  descricao: string;
  /** Tecnologias e, quando houver, quem pode entrar. */
  detalhe: string;
  acao: string;
  link: string;
  codigo?: string;
  /** Arquivo em `public/projetos`, com 600 px de largura. */
  imagem: string;
  /** Cores do próprio projeto. */
  fundo: string;
  texto: string;
  botao: string;
  textoBotao: string;
}

/** A ordem daqui é a da página. Os dois primeiros aparecem maiores. */
export const projetos: Projeto[] = [
  {
    nome: 'Disponibiliza',
    descricao:
      'Agenda para clínicas que confirma as consultas sozinha pelo WhatsApp e mostra quem vem e quem precisa remarcar.',
    detalhe: 'TypeScript',
    acao: 'Abrir o Disponibiliza',
    link: 'https://disponibiliza.com.br/',
    imagem: 'disponibiliza.webp',
    fundo: '#183651',
    texto: '#ffffff',
    botao: '#ffffff',
    textoBotao: '#183651',
  },
  {
    nome: 'FinancePro',
    descricao:
      'Finanças pessoais em um lugar só: contas, lançamentos, extratos conciliados e fluxo de caixa.',
    detalhe: 'Java, Spring Boot e Vaadin',
    acao: 'Abrir o FinancePro',
    link: 'https://finance.pro.br/inicio',
    imagem: 'financepro.webp',
    fundo: '#4fa37c',
    texto: '#08130e',
    botao: '#08130e',
    textoBotao: '#ffffff',
  },
  {
    nome: 'WordBR',
    descricao:
      'Jogo de palavras em português, para jogar sozinho ou com amigos.',
    detalhe: 'TypeScript, NestJS e React',
    acao: 'Jogar',
    link: 'https://jogue-wordbr.vercel.app/',
    codigo: 'https://github.com/thgmagno/wordbr',
    imagem: 'wordbr.webp',
    fundo: '#ff6b4a',
    texto: '#241c47',
    botao: '#2b2350',
    textoBotao: '#fff6e9',
  },
  {
    nome: '50 Repz',
    descricao:
      'Treinos para academia, casa e rua, com plano em 5 níveis e registro da evolução.',
    detalhe: 'TypeScript',
    acao: 'Abrir o 50 Repz',
    link: 'https://50repz.up.railway.app/',
    imagem: '50repz.webp',
    fundo: '#b9c5d6',
    texto: '#1d2433',
    botao: '#1d2433',
    textoBotao: '#ffffff',
  },
  {
    nome: 'Clara',
    descricao:
      'Registra o que você come por texto, áudio ou foto, e faz as contas.',
    detalhe: 'TypeScript e IA. Entrada com convite',
    acao: 'Abrir a Clara',
    link: 'https://claraapp.up.railway.app/',
    imagem: 'clara.webp',
    fundo: '#3f674e',
    texto: '#fdfaf0',
    botao: '#fdfaf0',
    textoBotao: '#24402f',
  },
  {
    nome: 'Pipira',
    descricao: 'Babá eletrônica no navegador.',
    detalhe: 'TypeScript. Uso da família',
    acao: 'Abrir a Pipira',
    link: 'https://pipira.up.railway.app/',
    imagem: 'pipira.webp',
    fundo: '#8f1d2f',
    texto: '#fff3e6',
    botao: '#f3b45c',
    textoBotao: '#2a0d10',
  },
];

export const tecnologias = [
  ['Telas', 'React, Next.js, TypeScript, Tailwind CSS'],
  ['Servidor', 'Node.js, NestJS, Express, Java com Spring Boot, Python'],
  ['Banco de dados', 'PostgreSQL, Supabase, MySQL'],
  ['Publicação', 'Vercel, Railway, Fly.io, Docker, testes unitários'],
] as const;

export const whatsapp = `https://wa.me/5548991808906?text=${encodeURIComponent('Oi, Thiago! Vi seu site e quero conversar sobre um projeto.')}`;

export const contatos = [
  ['E-mail', 'mailto:thgmgn@gmail.com'],
  ['LinkedIn', 'https://www.linkedin.com/in/thgmagno'],
  ['GitHub', 'https://github.com/thgmagno'],
] as const;
