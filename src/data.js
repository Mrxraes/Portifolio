/* ============ CONTATOS ============
   Troque aqui se algum endereço mudar. O WhatsApp vai com código do país e DDD. */
export const WHATSAPP = "5511932315932";
export const LINKEDIN = "https://www.linkedin.com/in/bruno-de-moraes-mendes41a3902b2/";
export const GITHUB = "https://github.com/Mrxraes";
export const wa = t => "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t);

/* Texto pré-escrito que abre no WhatsApp. Use *texto* para negrito. */
export const MENSAGEM = {
  rapida: "Olá, Bruno! Vi o seu portfólio e gostaria de conversar com você.",
  titulo: "*Mensagem pelo portfólio*",
  abertura: nome => "Olá, Bruno! Meu nome é *" + nome + "* e vi o seu portfólio.",
  rotulos: { motivo: "Assunto", recado: "Mensagem" },
  fechamento: "Fico no aguardo. Obrigado!"
};
export function montarMensagem({ nome, motivo, recado }) {
  const R = MENSAGEM.rotulos;
  const blocos = [MENSAGEM.titulo, MENSAGEM.abertura(nome), "*" + R.motivo + ":* " + motivo];
  if (recado) blocos.push("*" + R.recado + ":*\n" + recado);
  blocos.push(MENSAGEM.fechamento);
  return blocos.join("\n\n");
}

/* ============ PROJETOS ============
   tipo: "sistema" | "loja" | "landing" (filtro)  ·  codigo: repositório (opcional)
   link: site no ar  ·  app: versão no navegador (opcional)  ·  apk: app Android (opcional)  ·  img: pasta public/projetos */
export const PROJETOS = [
  { tipo: "sistema", rotulo: "Aplicativo", nome: "Saldin – Finanças pessoais",
    texto: "App de gestão financeira pessoal: entradas e saídas, saldo do mês, contas a pagar, investimentos, relatórios com gráficos e um consultor de educação financeira no chat.",
    tech: "Java 21, Spring Boot, PostgreSQL, Redis, React Native (Expo), TypeScript",
    codigo: "https://github.com/Mrxraes/App-em-desenvolvimento", img: "projetos/saldin.png",
    link: "https://saldin-site.vercel.app", app: "https://saldin-personal.vercel.app", apk: "https://saldin-site.vercel.app/#baixar" },
  { tipo: "loja", rotulo: "Loja online", nome: "KAVEN – Streetwear",
    texto: "Loja de moda streetwear com vitrine por categorias, carrinho, chat de ajuda e frete calculado pela distância até o cliente.",
    tech: "HTML, CSS, JavaScript, API de frete", codigo: "https://github.com/Mrxraes/e-commerce-de-moda", link: "https://keven-commerce.vercel.app/", img: "projetos/kaven.png" },
  { tipo: "loja", rotulo: "Loja online", nome: "Yooo – Milkshakes",
    texto: "Vitrine de sabores com escolha de tamanho, carrinho e pedido finalizado direto no WhatsApp.",
    tech: "HTML, CSS, JavaScript, WhatsApp", codigo: "https://github.com/Mrxraes/Landing-page-para-uma-sorveteria", link: "https://yooo-orpin.vercel.app/", img: "projetos/yooo.png" },
  { tipo: "landing", rotulo: "Site com encomenda", nome: "Ayra Ferramentas",
    texto: "Site de um ateliê de ferros de santo e ferramentas de orixá feitos à mão. Mostra os trabalhos recentes e tem um formulário de encomenda em passos que monta o pedido e abre o WhatsApp.",
    tech: "HTML, CSS, JavaScript, WhatsApp", link: "https://www.ayraferramentas.com/", img: "projetos/ayra.png" },
  { tipo: "loja", rotulo: "Restaurante", nome: "Come Bem – Restaurante",
    texto: "Site de um restaurante de comida caseira em Mauá, com cardápio, explicação de como pedir, avaliações, localização e pedido pelo WhatsApp.",
    tech: "Web, JavaScript, WhatsApp", link: "https://come-bem-restaurante.vercel.app/", img: "projetos/comebem.png" }
];

/* ============ PROJETOS DE ESTUDO ============ */
export const ESTUDOS = [
  { nome: "Cálculo de frete", lang: "C# e .NET", cor: "#7B3FA0", repo: "Calculo-de-Frete",
    texto: "Calcula distância, tempo e valor do frete entre dois endereços usando as APIs Nominatim (OpenStreetMap) e OSRM, com entrega normal ou expressa." },
  { nome: "Organização financeira", lang: "C# e SQLite", cor: "#7B3FA0", repo: "Organiza-o-do-financeiro-com-C-e-SQLite",
    texto: "Programa de terminal que registra entradas e saídas de dinheiro em um banco SQLite, com cadastro, consulta e exclusão de registros." },
  { nome: "Jogo da forca", lang: "Python", cor: "#3776AB", repo: "Jogo-da-forca",
    texto: "Jogo da forca no terminal: sorteia a palavra de um arquivo e guarda a pontuação de cada jogador em um arquivo de texto." },
  { nome: "Página de cadastro", lang: "JavaScript", cor: "#F7DF1E", repo: "Pagina-de-Cadastro",
    texto: "Formulário que monta um objeto a partir de uma classe e salva os cadastros no Local Storage do navegador." },
  { nome: "Cálculo de IMC", lang: "Java", cor: "#ED8B00", repo: "calculo-de-imc",
    texto: "Programa de terminal que calcula o IMC e informa a faixa correspondente. Feito na disciplina de Programação Orientada a Objetos." },
  { nome: "Desconto para loja", lang: "Python", cor: "#3776AB", repo: "Sistema-simples-de-c-lculo-de-desconto-para-loja",
    texto: "Aplica 20% de desconto em compras acima de R$ 199,90 e mostra os valores formatados em reais." },
  { nome: "Gerador de cores", lang: "JavaScript", cor: "#F7DF1E", repo: "gerador-cores",
    texto: "Gera uma cor RGB aleatória a cada clique e aplica um tom mais escuro ao texto para manter o contraste." },
  { nome: "Relógio automático", lang: "JavaScript", cor: "#F7DF1E", repo: "Relogio-automatico",
    texto: "Relógio digital que atualiza horas, minutos e segundos sozinho, com layout em Flexbox." },
  { nome: "Calculadora básica", lang: "JavaScript", cor: "#F7DF1E", repo: "Sistema-de-opera-es-aritm-ticas-b-sicas-1",
    texto: "Soma, subtração, multiplicação e média de dois números digitados na página." }
];

/* ============ ASSISTENTE ============
   Cada assunto ganha pontos por palavra-chave; o de maior nota responde. */
export const MENU = ["Quem é o Bruno?", "O que ele sabe fazer?", "Ver projetos", "Como falar com ele?", "Quero deixar um recado"];
const LINK_WA = { texto: "WhatsApp", href: () => wa(MENSAGEM.rapida) };
const LINK_IN = { texto: "LinkedIn", href: LINKEDIN };
const LINK_GH = { texto: "GitHub", href: GITHUB };

export const BASE = [
  { id: "saudacao", chaves: ["oi", "ola", "bom dia", "boa tarde", "boa noite", "e ai", "hey", "opa"],
    resposta: "Olá! Escolha uma opção abaixo ou escreva sua pergunta." },
  { id: "obrigado", chaves: ["obrigado", "obrigada", "valeu", "agradeco", "brigado"],
    resposta: "Por nada! Se quiser saber mais alguma coisa, é só perguntar." },
  { id: "quem", chaves: ["quem e", "quem eh", "sobre voce", "sobre o bruno", "sobre ele", "bruno", "apresenta", "formacao", "estuda", "faculdade", "curso", "conta sobre"],
    resposta: "O Bruno de Moraes Mendes é desenvolvedor full stack e estuda Análise e Desenvolvimento de Sistemas. Ele gosta de construir o projeto inteiro: a API, o banco de dados, o aplicativo e o site. O projeto mais completo dele é o Saldin, um app de finanças pessoais.",
    sugestoes: ["O que ele sabe fazer?", "Ver projetos", "Quero deixar um recado"], links: [{ texto: "Ver Sobre mim", href: "#sobre" }, LINK_IN] },
  { id: "tecnologias", chaves: ["sabe fazer", "o que ele faz", "o que voce faz", "habilidade", "conhecimento", "tecnologia", "linguagem", "stack", "java", "spring", "react", "typescript", "javascript", "c#", ".net", "sql", "postgres", "postgresql", "banco de dados", "back-end", "backend", "front-end", "frontend", "programa", "ferramenta", "mobile"],
    resposta: "No back-end: Java com Spring Boot e JPA, além de C# e .NET, criando APIs REST.\nNo front-end e no mobile: TypeScript, JavaScript, React e React Native.\nBancos de dados: PostgreSQL, SQL Server e SQLite.\nTambém já fez projetos de estudo em Python.\nNo dia a dia ele também usa Git, GitHub, Scrum e Kanban.",
    sugestoes: ["Ver projetos", "Como falar com ele?"], links: [{ texto: "Ver habilidades", href: "#habilidades" }, LINK_GH] },
  { id: "projetos", chaves: ["projeto", "portfolio", "portifolio", "trabalhos", "exemplo", "ja fez", "cases", "milkshake", "yooo", "ayra", "ferramentas", "come bem", "restaurante", "kaven", "keven", "streetwear", "loja", "estudo", "forca", "frete", "imc", "calculadora", "relogio", "cadastro", "gerador", "python"],
    resposta: "Os projetos do Bruno são:\n• Saldin: app de finanças pessoais (Java, Spring Boot, PostgreSQL e React Native). Já tem site, app para Android e versão para navegador no ar.\n• KAVEN: loja online de streetwear.\n• Yooo: loja de milkshakes com pedido pelo WhatsApp.\n• Ayra Ferramentas: site de um ateliê com encomenda pelo WhatsApp.\n• Come Bem: site de um restaurante com pedido pelo WhatsApp.\nTodos já estão no ar.\nTambém tem projetos de estudo em C#, Java, Python e JavaScript, como cálculo de frete com APIs de mapas, organização financeira com SQLite e um jogo da forca.",
    sugestoes: ["Me conta do Saldin", "Como falar com ele?"], links: [{ texto: "Ver projetos", href: "#projetos" }, LINK_GH] },
  { id: "saldin", chaves: ["saldin", "saldim", "financas", "financeiro", "financeira", "myfinances", "dinheiro", "gastos"],
    resposta: "O Saldin é um app de gestão financeira pessoal criado pelo Bruno: você registra entradas e saídas, acompanha o saldo do mês, as contas a pagar e os investimentos, vê relatórios com gráficos e conversa com um consultor de educação financeira.\nO back-end é em Java 21 com Spring Boot, PostgreSQL e Redis, e o app é em React Native com TypeScript. O site dele já está no ar, com o app para Android e a versão para navegador, e o código está no GitHub.",
    sugestoes: ["Ver projetos", "Quero deixar um recado"], links: [{ texto: "Site do Saldin", href: "https://saldin-site.vercel.app" }, { texto: "Código do Saldin", href: GITHUB + "/App-em-desenvolvimento" }] },
  { id: "contato", chaves: ["contato", "whatsapp", "zap", "falar com", "como falo", "telefone", "numero", "chamar", "email", "e-mail", "linkedin", "github", "rede social", "redes"],
    resposta: "Você pode falar com o Bruno pelo WhatsApp ou pelo LinkedIn, e ver o código dele no GitHub. Se preferir, deixe um recado aqui que eu monto a mensagem para o WhatsApp.",
    sugestoes: ["Quero deixar um recado", "Ver projetos"], links: [LINK_WA, LINK_IN, LINK_GH] },
  { id: "recado", chaves: ["recado", "deixar um recado", "mensagem", "quero conversar", "conversar com", "bater um papo", "vaga", "oportunidade", "emprego", "entrevista", "estagio", "proposta", "tenho um projeto", "agendar", "marcar", "reuniao"] },
  { id: "servicos", chaves: ["faz site", "fazer um site", "criar um site", "preciso de um", "orcamento", "quanto custa", "preco", "valor", "freela", "freelance", "servico", "cobra"],
    resposta: "Para falar sobre um projeto, o melhor é conversar direto com o Bruno. Deixe um recado aqui que eu monto a mensagem para o WhatsApp.",
    sugestoes: ["Quero deixar um recado", "Ver projetos"] }
];

export const limpar = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9.#\-\s]/g, " ").replace(/\s+/g, " ").trim();

export function entender(frase) {
  const f = " " + limpar(frase) + " ";
  let melhor = null, pontos = 0;
  for (const tema of BASE) {
    let nota = 0;
    for (const c of tema.chaves) {
      const k = limpar(c);
      const achou = k.length <= 4 ? f.includes(" " + k + " ") : f.includes(k);
      if (achou) nota += k.length >= 8 ? 3 : 2;
    }
    if (nota > pontos) { pontos = nota; melhor = tema; }
  }
  return pontos >= 2 ? melhor : null;
}
