import { useEffect, useRef, useState } from "react";
import { BASE, MENU, MENSAGEM, entender, limpar, montarMensagem, wa } from "../data.js";

const MOTIVOS = ["Vaga ou oportunidade", "Tenho um projeto", "Trocar uma ideia", "Outro assunto"];
const primeiroNome = n => n.split(" ")[0];
const formatarNome = n => n.replace(/\s+/g, " ").trim().split(" ").map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");

function lerMotivo(texto) {
  const t = limpar(texto);
  const exato = MOTIVOS.find(m => limpar(m) === t);
  if (exato) return exato;
  if (/vaga|oportunidade|emprego|trabalho|entrevista|estagio|contrat/.test(t)) return MOTIVOS[0];
  if (/projeto|site|app|aplicativo|sistema|loja|freela/.test(t)) return MOTIVOS[1];
  if (/ideia|conversar|papo|networking|conhecer/.test(t)) return MOTIVOS[2];
  const livre = texto.trim();
  return livre.length >= 2 ? livre.charAt(0).toUpperCase() + livre.slice(1) : null;
}

// Passos do recado, em ordem
const PASSOS = [
  { chave: "nome",
    pergunta: () => "Para começar, como posso te chamar?",
    ler: t => { const n = formatarNome(t.replace(/^(me chamo|meu nome e|meu nome é|sou o|sou a|sou)\s+/i, "")); return n.length >= 2 && n.length <= 60 && !/\d/.test(n) ? n : null; },
    erro: "Não consegui entender o nome. Pode escrever só como prefere ser chamado?" },
  { chave: "motivo", opcoes: MOTIVOS,
    pergunta: d => "Prazer, " + primeiroNome(d.nome) + "! Sobre o que você quer falar com o Bruno?",
    ler: lerMotivo,
    erro: "Escolha uma das opções ou escreva o assunto com suas palavras." },
  { chave: "recado", opcoes: ["Não, pode enviar"],
    pergunta: () => "Quer escrever uma mensagem para ele? Se não, é só tocar no botão.",
    ler: t => /^(nao|não|nada|n|so isso|só isso|pode enviar|sem mensagem)\b/i.test(limpar(t).replace("nao, ", "nao ")) || limpar(t) === "nao pode enviar" ? "" : t.trim(),
    erro: "" }
];

export default function Chat() {
  const [msgs, setMsgs] = useState([]);          // { id, tipo: "bot"|"me"|"typing", texto, links, acoes }
  const [chips, setChips] = useState([]);
  const [texto, setTexto] = useState("");
  const [ocupado, setOcupado] = useState(false);

  // estado do fluxo, em ref porque os timeouts precisam do valor atual
  const r = useRef({ modo: "menu", passo: 0, dados: {}, ocupado: false, iniciou: false, fila: [], id: 0 });
  const boxRef = useRef(null), msgsRef = useRef(null);

  useEffect(() => { const el = msgsRef.current; if (el) el.scrollTop = el.scrollHeight; }, [msgs, chips]);

  const add = m => { const id = ++r.current.id; setMsgs(l => [...l, { id, ...m }]); return id; };
  const setOc = v => { r.current.ocupado = v; setOcupado(v); };

  function botFala(txt, depois, extra = {}) {
    setOc(true); setChips([]);
    const id = add({ tipo: "typing" });
    setTimeout(() => {
      setMsgs(l => l.map(m => m.id === id ? { id, tipo: "bot", texto: txt, ...extra } : m));
      setOc(false);
      if (depois) depois();
      if (!r.current.ocupado && r.current.fila.length) processar(r.current.fila.shift());
    }, Math.min(450 + txt.length * 12, 1500));
  }

  const mostrarMenu = () => setChips(MENU);
  const responderTema = (tema, depois) => botFala(tema.resposta, depois || (() => setChips(tema.sugestoes || MENU)), { links: tema.links });
  const perguntarPasso = prefixo => {
    const ps = PASSOS[r.current.passo];
    botFala((prefixo || "") + ps.pergunta(r.current.dados), () => setChips(ps.opcoes || []));
  };

  function iniciarRecado() {
    Object.assign(r.current, { modo: "recado", passo: 0, dados: {} });
    botFala("Ótimo! Vou montar um recado para o Bruno, e no final o WhatsApp abre com a mensagem pronta. Se mudar de ideia, digite \"cancelar\".", () => perguntarPasso());
  }

  function finalizar() {
    const s = r.current, d = s.dados;
    s.modo = "menu"; s.fila.length = 0;
    const msg = montarMensagem(d), url = wa(msg);
    const resumo = "Tudo certo, " + primeiroNome(d.nome) + "! Resumo do recado:\n• Assunto: " + d.motivo + (d.recado ? "\n• Mensagem: " + d.recado : "") + "\n\nAbrindo o WhatsApp com tudo pronto...";
    const abrir = () => { try { (window.top || window).location.href = url; } catch { window.open(url, "_blank", "noopener"); } };
    botFala(resumo, () => { setChips(["Voltar ao início"]); setTimeout(abrir, 2200); }, { acoes: { url, msg } });
  }

  function processar(t) {
    const s = r.current, tema = entender(t);
    if (s.modo === "menu") {
      if (limpar(t) === "voltar ao inicio") return botFala("Claro! Sobre o que você quer saber?", mostrarMenu);
      if (tema && tema.id === "recado") return iniciarRecado();
      if (tema) return responderTema(tema);
      return botFala("Essa eu não sei responder, mas o Bruno sabe! Quer deixar um recado para ele?", () => setChips(["Quero deixar um recado", "Como falar com ele?", "Quem é o Bruno?"]));
    }
    const ps = PASSOS[s.passo];
    if (/^(cancelar|cancela|sair|voltar)$/.test(limpar(t))) {
      s.modo = "menu";
      return botFala("Tudo bem, recado cancelado. Posso ajudar com mais alguma coisa?", mostrarMenu);
    }
    const palavras = t.split(/\s+/).length;
    const parecePergunta = ps.chave !== "recado" && tema && tema.id !== "recado" && tema.resposta && (t.includes("?") || palavras >= (ps.chave === "nome" ? 4 : 3));
    const respostaDireta = ps.chave === "motivo" && MOTIVOS.some(m => limpar(m) === limpar(t));
    if (parecePergunta && !respostaDireta) return responderTema(tema, () => perguntarPasso("Voltando ao recado: "));
    const valor = ps.ler(t);
    if (valor === null) return botFala(ps.erro, () => setChips(ps.opcoes || []));
    s.dados[ps.chave] = valor; s.passo++;
    if (s.passo >= PASSOS.length) finalizar(); else perguntarPasso();
  }

  function responder(t) {
    t = t.trim();
    if (!t) return;
    setTexto(""); setChips([]);
    r.current.iniciou = true;
    add({ tipo: "me", texto: t });
    if (r.current.ocupado) { r.current.fila.push(t); return; }
    processar(t);
  }

  // O assistente começa sozinho quando a seção aparece na tela
  useEffect(() => {
    const iniciar = () => {
      if (r.current.iniciou) return;
      r.current.iniciou = true;
      botFala("Olá! Sou o assistente do Bruno. Posso te contar quem ele é, o que ele sabe fazer, mostrar os projetos ou ajudar você a falar com ele. Por onde quer começar?", mostrarMenu);
    };
    if (!("IntersectionObserver" in window)) return iniciar();
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); iniciar(); } }, { threshold: .35 });
    io.observe(boxRef.current);
    return () => io.disconnect();
  }, []);

  const copiar = (msg, e) => {
    const b = e.currentTarget;
    navigator.clipboard?.writeText(msg).then(() => { b.textContent = "Copiada!"; }, () => {});
  };

  return (
    <div className="form bk" ref={boxRef} role="region" aria-label="Chat com o assistente do Bruno">
      <div className="bk-head"><span className="bk-dot" /><div><b>Assistente do Bruno</b><small>Pergunte sobre mim ou deixe um recado</small></div></div>
      <div className="bk-msgs" ref={msgsRef} aria-live="polite">
        {msgs.map(m => m.tipo === "typing"
          ? <div key={m.id} className="bk-m bot bk-typing"><i /><i /><i /></div>
          : (
            <div key={m.id} className={"bk-m " + m.tipo}>
              {m.texto}
              {m.links && <><br />{m.links.map(l => {
                const href = typeof l.href === "function" ? l.href() : l.href;
                const ext = !href.startsWith("#");
                return <a key={l.texto} className="bk-link" href={href} {...(ext ? { target: "_blank", rel: "noopener" } : {})}>{l.texto}</a>;
              })}</>}
              {m.acoes && <><br /><a className="bk-link" href={m.acoes.url} target="_blank" rel="noopener">Abrir o WhatsApp agora</a><button type="button" className="bk-link" onClick={e => copiar(m.acoes.msg, e)}>Copiar mensagem</button></>}
            </div>
          ))}
      </div>
      <div className="bk-quick">
        {chips.map(c => <button key={c} type="button" className="bk-chip" onClick={() => responder(c)}>{c}</button>)}
      </div>
      <div className="bk-form">
        <input value={texto} onChange={e => setTexto(e.target.value)} onKeyDown={e => { if (e.key === "Enter" && !e.nativeEvent.isComposing) { e.preventDefault(); responder(texto); } }}
          type="text" enterKeyHint="send" autoComplete="off" placeholder="Digite sua mensagem..." aria-label="Digite sua mensagem" maxLength={300} />
        <button type="button" onClick={() => responder(texto)}>Enviar</button>
      </div>
      <p className="hint bk-note">Nada é guardado neste site. O recado só é enviado quando você abre o WhatsApp.</p>
    </div>
  );
}
