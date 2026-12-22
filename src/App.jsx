import { useEffect, useState } from "react";
import Icon from "./components/Icon.jsx";
import Projetos from "./components/Projetos.jsx";
import Reveal from "./components/Reveal.jsx";
import Chat from "./components/Chat.jsx";
import { GITHUB, LINKEDIN, MENSAGEM, wa } from "./data.js";

const TECHS = [
  ["HTML", "H5", "#E34F26", "#fff"], ["CSS", "C3", "#1572B6", "#fff"], ["JavaScript", "JS", "#F7DF1E", "#111"],
  ["TypeScript", "TS", "#3178C6", "#fff"], ["React e React Native", "RN", "#61DAFB", "#0a0f1e"], ["Java e Spring Boot", "Jv", "#ED8B00", "#fff"],
  ["C# e .NET", "C#", "#7B3FA0", "#fff"], ["PostgreSQL", "PG", "#336791", "#fff"], ["SQL Server e SQLite", "SQL", "#CC2927", "#fff"]
];

const SKILLS = [
  ["{ }", "Back-end", ["Java", "Spring Boot", "JPA e Hibernate", "C#", ".NET", "APIs REST"]],
  ["</>", "Front-end e mobile", ["React", "TypeScript", "JavaScript", "React Native", "HTML e CSS"]],
  ["DB", "Bancos de dados", ["PostgreSQL", "SQL Server", "SQLite"]],
  ["Git", "Ferramentas", ["Git e GitHub", "Scrum", "Kanban"]],
  ["Bot", "Chatbots", ["Perguntas frequentes", "Chatbot com IA", "Encaminha para WhatsApp e e-mail"]]
];

export default function App() {
  const [tema, setTema] = useState(() => localStorage.getItem("tema") || "dark");
  useEffect(() => { document.documentElement.dataset.theme = tema; localStorage.setItem("tema", tema); }, [tema]);
  const claro = tema === "light";
  const zap = wa(MENSAGEM.rapida);
  return (
    <>
      <header className="top">
        <div className="wrap nav">
          <a className="logo" href="#inicio"><i />Bruno Mendes</a>
          <nav aria-label="Principal">
            <ul>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#sobre">Sobre mim</a></li>
              <li><a href="#habilidades">Habilidades</a></li>
              <li><a href="#conversar">Vamos conversar</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </nav>
          <div className="nav-right">
            <button type="button" className="theme-btn" onClick={() => setTema(claro ? "dark" : "light")} aria-pressed={claro} aria-label={claro ? "Usar tema escuro" : "Usar tema branco e preto"} title={claro ? "Tema escuro" : "Tema branco e preto"}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={claro ? "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" : "M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v3h-2V1zm0 19h2v3h-2v-3zM1 11h3v2H1v-2zm19 0h3v2h-3v-2zM4.2 5.6l1.4-1.4 2.1 2.1-1.4 1.4-2.1-2.1zm12.1 12.1 1.4-1.4 2.1 2.1-1.4 1.4-2.1-2.1zM5.6 19.8l-1.4-1.4 2.1-2.1 1.4 1.4-2.1 2.1zM18.4 4.2l1.4 1.4-2.1 2.1-1.4-1.4 2.1-2.1z"} /></svg>
            </button>
            <a className="btn btn-primary btn-sm" href="#conversar">Fale comigo</a>
          </div>
        </div>
      </header>

      <main id="inicio">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="eyebrow">Desenvolvedor full stack</span>
              <h1>Me chamo <span className="grad">Bruno</span>.<span className="sub">Desenvolvo APIs, aplicativos e sites, do banco de dados à tela do celular.</span></h1>
              <p className="lead">Estudo Análise e Desenvolvimento de Sistemas e trabalho com Java e Spring Boot, C# e .NET, TypeScript, React e React Native, e PostgreSQL.</p>
              <div className="cta-row">
                <a className="btn btn-primary" href="#projetos">Ver projetos</a>
                <a className="btn btn-ghost" href={GITHUB} target="_blank" rel="noopener"><Icon name="gh" />GitHub</a>
                <a className="btn btn-ghost" href={LINKEDIN} target="_blank" rel="noopener"><Icon name="in" />LinkedIn</a>
              </div>
              <p className="label">Tecnologias que eu uso</p>
              <div className="techs">
                {TECHS.map(([t, s, bg, fg]) => <span key={t} className="tech" title={t} style={{ background: bg, color: fg }}>{s}</span>)}
              </div>
            </div>
            <div className="portrait">
              <img className="hero-photo" src="foto-bruno.webp" alt="Foto de Bruno de Moraes Mendes" width="640" height="800" fetchpriority="high" />
              <div className="codecard" aria-hidden="true">
                <div className="cc-h">&lt;/&gt; código</div>
                <span className="k">const</span> bruno = {"{"}<br />&nbsp;&nbsp;foco: <span className="s">"back-end e mobile"</span>,<br />&nbsp;&nbsp;stack: [<span className="s">"Java"</span>, <span className="s">"C#"</span>, <span className="s">"TS"</span>],<br />&nbsp;&nbsp;banco: <span className="s">"PostgreSQL"</span><br />{"};"}
              </div>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Resumo das tecnologias">
          <div className="wrap statgrid">
            <div><b className="grad">Java · C#</b><span>back-end com Spring Boot e .NET</span></div>
            <div><b className="grad">React</b><span>web e mobile em TypeScript</span></div>
            <div><b className="grad">PostgreSQL</b><span>também SQL Server e SQLite</span></div>
            <div><b className="grad">ADS</b><span>Análise e Desenvolvimento de Sistemas</span></div>
          </div>
        </section>

        <Projetos />

        <section id="sobre">
          <div className="wrap about">
            <Reveal className="about-photo" x={-20} y={0}><img src="foto-sobre.jpg" alt="Foto de Bruno de Moraes Mendes de óculos e jaqueta azul-marinho" width="720" height="1280" loading="lazy" /></Reveal>
            <Reveal className="about-text" x={20} y={0} delay={0.12}>
              <h2>Sobre mim</h2>
              <p className="about-hi">Prazer, <span className="grad">Bruno de Moraes!</span></p>
              <p>Estudo Análise e Desenvolvimento de Sistemas e gosto de construir o projeto inteiro: a API, o banco de dados, o aplicativo e o site.</p>
              <p>No back-end, trabalho com Java e o ecossistema Spring, como o Spring Boot, e também com C# e .NET. No front-end e no mobile, uso TypeScript, JavaScript, React e React Native. Para guardar os dados, trabalho com PostgreSQL, SQL Server e SQLite.</p>
              <p>Quer conversar sobre uma vaga, um projeto ou só trocar uma ideia? Me chame pelo <a href="#conversar">chat</a>, no <a href={LINKEDIN} target="_blank" rel="noopener">LinkedIn</a> ou veja meu código no <a href={GITHUB} target="_blank" rel="noopener">GitHub</a>.</p>
            </Reveal>
          </div>
        </section>

        <section id="habilidades" className="skillsec">
          <div className="wrap">
            <Reveal className="sec-head c"><span className="kicker">Habilidades</span><h2>Tecnologias que eu domino</h2><p className="lead">Do banco de dados à tela do celular, cuido de cada camada do projeto.</p></Reveal>
            <div className="sk">
              {SKILLS.map(([ic, t, pills], i) => (
                <Reveal className="skc" key={t} delay={i * 0.07}><span className="ic">{ic}</span><h3>{t}</h3><div className="pills">{pills.map(p => <span className="pill" key={p}>{p}</span>)}</div></Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="conversar" className="book">
          <div className="wrap book-grid">
            <div>
              <h2>Vamos conversar?</h2>
              <p className="lead" style={{ marginTop: 12 }}>Quer saber mais sobre mim, falar sobre uma vaga, um projeto ou só trocar uma ideia? Pergunte no chat ou deixe um recado: no final, o WhatsApp abre com a mensagem pronta.</p>
              <ul className="contacts">
                <li><a href={zap} target="_blank" rel="noopener"><Icon name="wa" /><span>WhatsApp<small>A forma mais rápida de falar comigo</small></span></a></li>
                <li><a href={LINKEDIN} target="_blank" rel="noopener"><Icon name="in" /><span>LinkedIn<small>Formação e experiência</small></span></a></li>
                <li><a href={GITHUB} target="_blank" rel="noopener"><Icon name="gh" /><span>GitHub<small>Meus repositórios e código</small></span></a></li>
              </ul>
            </div>
            <Chat />
          </div>
        </section>
      </main>

      <footer id="contato">
        <div className="wrap">
          <div className="foot">
            <div>
              <a className="logo" href="#inicio"><i />Bruno de Moraes Mendes</a>
              <p style={{ marginTop: 12, maxWidth: "34ch" }}>Desenvolvedor full stack. Portfólio com meus projetos, tecnologias e contato.</p>
            </div>
            <div>
              <h3>Contato</h3>
              <ul>
                <li><a href={zap} target="_blank" rel="noopener"><Icon name="wa" />WhatsApp</a></li>
                <li><a href={LINKEDIN} target="_blank" rel="noopener"><Icon name="in" />LinkedIn</a></li>
                <li><a href={GITHUB} target="_blank" rel="noopener"><Icon name="gh" />GitHub</a></li>
              </ul>
            </div>
            <div>
              <h3>Navegação</h3>
              <ul>
                <li><a href="#projetos">Projetos</a></li>
                <li><a href="#sobre">Sobre mim</a></li>
                <li><a href="#habilidades">Habilidades</a></li>
                <li><a href="#conversar">Vamos conversar</a></li>
              </ul>
            </div>
          </div>
          <p className="legal">© 2026 Bruno de Moraes Mendes. Todos os direitos reservados.</p>
        </div>
      </footer>
    </>
  );
}
