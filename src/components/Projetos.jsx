import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "./Icon.jsx";
import Reveal from "./Reveal.jsx";
import { PROJETOS, ESTUDOS, GITHUB } from "../data.js";

const FILTROS = [
  ["todos", "Todos"],
  ["sistema", "Aplicativos e sistemas"],
  ["loja", "Lojas e restaurantes"],
  ["landing", "Sites"]
];

// Notebook: cada clique alterna o estado aberto (true) / fechado (false)
function Projeto({ p, inverso }) {
  const [aberto, setAberto] = useState(false);
  const alternar = () => setAberto(v => !v);

  return (
    <article className={"proj" + (inverso ? " proj--inverso" : "")}>
      <Reveal className="proj__lap" y={36}>
        <button
          type="button"
          className={"lap-btn" + (aberto ? " is-open" : "")}
          onClick={alternar}
          aria-expanded={aberto}
          aria-label={`${p.nome}: ${aberto ? "esconder" : "mostrar"} opções`}
        >
          <img src={p.img} alt={`${p.nome} aberto em um notebook`} width="787" height="553" loading="lazy" />
        </button>
        <AnimatePresence>
          {aberto && (
            <motion.div
              className="lap-acoes"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18 }}
            >
              {p.link && <a className="btn btn-ghost" href={p.link} target="_blank" rel="noopener"><Icon name="site" />Ir ao site</a>}
              {p.app && <a className="btn btn-ghost" href={p.app} target="_blank" rel="noopener"><Icon name="web" />Usar no navegador</a>}
              {p.apk && <a className="btn btn-ghost" href={p.apk} target="_blank" rel="noopener"><Icon name="apk" />Instalar o app</a>}
              {p.codigo && <a className="btn btn-ghost" href={p.codigo} target="_blank" rel="noopener" aria-label={`Código de ${p.nome} no GitHub`}><Icon name="gh" />GitHub</a>}
            </motion.div>
          )}
        </AnimatePresence>
      </Reveal>
      <Reveal className="proj__balao" x={inverso ? -18 : 18} y={10} delay={0.18}>
        <div className="cc-h">&lt;/&gt; {p.rotulo.toLowerCase()}</div>
        <h3>{p.nome}</h3>
        <p>{p.texto}</p>
        <div className="proj__stack"><span className="k">stack:</span> "{p.tech}"</div>
      </Reveal>
    </article>
  );
}

export default function Projetos() {
  const [filtro, setFiltro] = useState("todos");
  const lista = PROJETOS.filter(p => filtro === "todos" || p.tipo === filtro);

  return (
    <section id="projetos" className="projetos">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="kicker">Projetos</span>
          <h2>O que eu já desenvolvi</h2>
          <p className="lead">Projetos que eu criei do zero. Clique no notebook para mostrar ou esconder os links; clique de novo para fechar.</p>
        </Reveal>
        <div className="filters" role="group" aria-label="Filtrar projetos">
          {FILTROS.map(([id, nome]) => (
            <button key={id} className="chip" aria-pressed={filtro === id} onClick={() => setFiltro(id)}>{nome}</button>
          ))}
        </div>
        <div className="cards">
          {lista.map((p, i) => <Projeto key={p.nome} p={p} inverso={i % 2 === 1} />)}
        </div>
        <Reveal className="study-head">
          <h3>Projetos de estudo</h3>
          <p>Programas menores que fiz enquanto aprendia cada linguagem, de APIs de mapas a jogos no terminal. Toque em um para ver o código no GitHub.</p>
        </Reveal>
        <div className="mini">
          {ESTUDOS.map(p => (
            <a key={p.repo} className="mini-card" href={`${GITHUB}/${p.repo}`} target="_blank" rel="noopener">
              <span className="lang"><i style={{ "--c": p.cor }} />{p.lang}</span>
              <h4>{p.nome}</h4>
              <p>{p.texto}</p>
              <span className="go"><Icon name="gh" />Ver código</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
