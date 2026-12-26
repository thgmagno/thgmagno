# Como adicionar um projeto ao site

São duas mudanças: a imagem da tela e os dados do projeto. Dá para fazer tudo pelo site do GitHub, sem instalar nada.

## 1. Prepare a imagem

1. No computador, abra o projeto no Chrome e aperte `F12`.
2. Aperte `Ctrl + Shift + M` para ver como celular e escolha **390 x 844** no topo.
3. Feche avisos de cookies. Evite telas com dados pessoais, preços ou promoções, que envelhecem.
4. No menu de três pontos dessa barra, escolha **Capture screenshot**.
5. Abra a imagem em [squoosh.app](https://squoosh.app), ligue **Resize** com largura **600** e escolha o formato **WebP**.
6. Salve com um nome simples, em minúsculas e sem espaços, como `meu-app.webp`.

Não precisa cortar: o site mostra a parte de cima da tela.

## 2. Envie a imagem

No GitHub, abra a pasta [`public/projetos`](../public/projetos), clique em **Add file → Upload files**, escolha a imagem e confirme em **Commit changes**, direto na `main`.

Envie a imagem **antes** de mexer nos dados. Assim o site nunca fica com uma imagem faltando.

## 3. Acrescente os dados

Abra [`src/conteudo.ts`](../src/conteudo.ts), clique no lápis e cole este bloco dentro da lista `projetos`, na posição em que ele deve aparecer:

```ts
  {
    nome: 'Meu App',
    descricao: 'Uma frase sobre o que ele faz para quem usa.',
    detalhe: 'TypeScript e React',
    acao: 'Abrir o Meu App',
    link: 'https://meu-app.com.br/',
    imagem: 'meu-app.webp',
    fundo: '#183651',
    texto: '#ffffff',
    botao: '#ffffff',
    textoBotao: '#183651',
  },
```

| Campo                  | O que colocar                                                            |
| ---------------------- | ------------------------------------------------------------------------ |
| `nome`                 | O nome que as pessoas conhecem, não o do repositório                     |
| `descricao`            | Uma frase curta, sem termos técnicos                                     |
| `detalhe`              | Tecnologias. Se a entrada for restrita, avise: "Entrada com convite"     |
| `acao`                 | O texto do botão                                                         |
| `link`                 | O endereço completo, com `https://`                                      |
| `codigo`               | Opcional: endereço do repositório, se for público. Mostra "Ver o código" |
| `imagem`               | O nome do arquivo enviado no passo 2                                     |
| `fundo` e `texto`      | Cor do cartão e das letras. Use a cor principal do projeto               |
| `botao` e `textoBotao` | Cor do botão e das letras dele                                           |

As cores vão sempre com `#` e seis dígitos. Prefira um fundo diferente dos cartões vizinhos.

Os **dois primeiros** projetos da lista aparecem maiores. Um número par de projetos fecha melhor as linhas no computador.

Confirme em **Commit changes**, direto na `main`.

## 4. Confira

1. Na aba [Actions](https://github.com/thgmagno/thgmagno/actions), espere o resultado ficar verde.
2. Abra https://thgmagno.vercel.app, no celular e no computador, e toque no botão do projeto.

A Vercel publica mesmo que a aba Actions fique vermelha. Nesse caso, corrija logo:

| Erro                               | O que fazer                                                 |
| ---------------------------------- | ----------------------------------------------------------- |
| `tem imagem e link seguro`         | Confira o nome do arquivo e se o link começa com `https://` |
| `tem texto legível sobre as cores` | Escureça uma das cores ou clareie a outra                   |
| `format:check`                     | Compare aspas, vírgulas e espaços com os projetos vizinhos  |

## Mudar ou tirar um projeto

- **Mudar a ordem, o texto ou o link:** edite o bloco dele em `src/conteudo.ts`.
- **Trocar a imagem:** envie outra com um nome novo e atualize o campo `imagem`.
- **Tirar:** apague o bloco inteiro e, depois, a imagem.

## Com o projeto no computador

Precisa de Node 22.

```bash
npm install
npm run dev      # mostra o site enquanto você edita
npm run format   # arruma aspas, vírgulas e espaços
npm run types && npm run lint && npm run format:check && npm test && npm run build
```

## Pedindo ao Claude

Mande o endereço e uma frase sobre o projeto, e peça para seguir este manual.
