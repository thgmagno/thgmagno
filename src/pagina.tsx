import type { CSSProperties } from 'react';
import {
  contatos,
  projetos,
  tecnologias,
  whatsapp,
  type Projeto,
} from './conteudo.ts';

export function Pagina() {
  return (
    <div className="pagina">
      <header className="topo">
        <img src="/foto.webp" alt="" width="40" height="40" />
        <span>Thiago Magno</span>
        <nav aria-label="Seções">
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>
      <main>
        <section className="abertura">
          <h1>Crio sistemas web, do banco à tela.</h1>
          <p>
            Sou o Thiago, desenvolvedor web. Cuido de cada projeto do começo ao
            fim: planejo, desenvolvo, publico e mantenho no ar. Estes são alguns
            dos que criei.
          </p>
          <a className="botao" href={whatsapp}>
            Conversar no WhatsApp
          </a>
        </section>
        <section id="projetos" className="projetos" aria-label="Projetos">
          {projetos.map((p, i) => (
            <Cartao key={p.nome} projeto={p} primeiro={i < 2} />
          ))}
        </section>
        <section className="tecnologias">
          <h2>Com o que trabalho</h2>
          <dl>
            {tecnologias.map(([area, lista]) => (
              <div key={area}>
                <dt>{area}</dt>
                <dd>{lista}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section id="contato" className="contato">
          <h2>Tem um projeto em mente?</h2>
          <p>Me conte o que você precisa.</p>
          <div className="botoes">
            <a className="botao" href={whatsapp}>
              WhatsApp
            </a>
            {contatos.map(([nome, link]) => (
              <a key={nome} className="botao contorno" href={link}>
                {nome}
              </a>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Cartao({
  projeto: p,
  primeiro,
}: {
  projeto: Projeto;
  primeiro: boolean;
}) {
  const cores = {
    '--fundo': p.fundo,
    '--texto': p.texto,
    '--botao': p.botao,
    '--texto-botao': p.textoBotao,
  } as CSSProperties;
  return (
    <article className={primeiro ? 'cartao grande' : 'cartao'} style={cores}>
      <div className="sobre">
        <h2>{p.nome}</h2>
        <p>{p.descricao}</p>
        <p className="detalhe">{p.detalhe}</p>
        <div className="botoes">
          <a className="botao" href={p.link}>
            {p.acao}
          </a>
          {p.codigo && (
            <a className="botao contorno" href={p.codigo}>
              Ver o código
            </a>
          )}
        </div>
      </div>
      <img
        className="aparelho"
        src={`/projetos/${p.imagem}`}
        alt={`Tela do ${p.nome} no celular`}
        width="600"
        height="1000"
        loading={primeiro ? 'eager' : 'lazy'}
      />
    </article>
  );
}
