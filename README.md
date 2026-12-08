# Portfólio · Bruno de Moraes Mendes

Portfólio pessoal de desenvolvedor full stack: projetos, tecnologias e contato. É uma página única, feita só com **HTML, CSS e JavaScript puro**, sem frameworks, sem build e sem dependências para instalar. Basta abrir o arquivo no navegador.

## O que tem na página

- **Topo (hero):** apresentação, links para GitHub e LinkedIn, tecnologias e ilustração.
- **Projetos:** cards dos projetos reais (Saldin, KAVEN, Yooo e Marco Contabilidade) com filtro por tipo. Projeto sem site no ar mostra "Site em breve".
- **Sobre mim** e **Habilidades:** texto de apresentação e tecnologias por área.
- **Vamos conversar:** links de contato (WhatsApp, LinkedIn, GitHub) e um assistente que conta quem eu sou, o que sei fazer e quais são os projetos, e ajuda a deixar um recado (nome, assunto e mensagem) que abre no WhatsApp com a mensagem pronta.
- **Rodapé** com contatos e navegação.
- Layout pensado primeiro para celular, tema escuro azul (preto-azulado com brilho azul, cartões de vidro e pílulas) e elementos que surgem conforme a rolagem.

## Como usar

1. Baixe o arquivo `index.html`.
2. Abra com dois cliques no navegador. Pronto.

Para editar, abra o arquivo em qualquer editor de texto (por exemplo, o VS Code) e salve. Atualize a página no navegador para ver a mudança.

## Onde editar cada coisa

Tudo fica dentro do próprio `index.html`. Procure pelos nomes abaixo (Ctrl+F).

| O que mudar | O que procurar no arquivo |
| --- | --- |
| WhatsApp, LinkedIn e GitHub | `const WHATSAPP`, `const LINKEDIN`, `const GITHUB` (os links fixos no HTML também usam esses endereços) |
| Texto da mensagem enviada ao WhatsApp | `const MENSAGEM` |
| Projetos mostrados na página | `const PROJETOS` (copie um bloco `{ ... }`, cole abaixo e troque os textos) |
| Link do site do Saldin | `const PROJETOS`, no bloco do Saldin: preencha `link: ""` |
| Imagens ilustradas dos projetos | `const ARTES` |
| Perguntas e respostas que o chatbot entende | `const BASE` (cada assunto tem `chaves` e `resposta`) |
| Botões iniciais do assistente | `const MENU` |
| Perguntas do recado | `const PASSOS` (nome, assunto e mensagem) e `MOTIVOS` (assuntos oferecidos) |
| Textos de "Sobre mim" e "Habilidades" | seções `id="sobre"` e `id="habilidades"` |
| Cores | bloco `:root { ... }` no começo do CSS (`--brand`, `--bg`, `--ink`...) |

### Como o chatbot funciona

Ele não usa inteligência artificial: funciona por regras. Isso deixa tudo gratuito, rápido e fácil de entender.

1. A frase digitada é "limpa" (letras minúsculas, sem acentos).
2. Cada assunto da `BASE` ganha pontos pelas palavras-chave que aparecem na frase.
3. O assunto com mais pontos responde. Se nenhum pontuar, o assistente sugere deixar um recado.

Para ensinar algo novo ao bot, copie um bloco da `BASE`, troque as `chaves` e a `resposta`, e salve.

### Como o WhatsApp é aberto

O endereço é montado assim: `https://wa.me/<número>?text=<mensagem>`. A mensagem vai pronta, e quem envia é a própria pessoa, tocando em enviar dentro do WhatsApp. Nada é guardado no site.

O botão flutuante "Vamos conversar" leva até a seção de conversa, onde estão o assistente e os links de contato.

## Publicar na internet

**Vercel (ou Netlify):**

1. Coloque o arquivo em um repositório no GitHub.
2. Na Vercel, importe o repositório e publique. Não precisa configurar nada.

**GitHub Pages:** com o arquivo como `index.html` na raiz do repositório, ative o Pages em *Settings → Pages*.

## Tecnologias

- HTML5, CSS3 e JavaScript (sem bibliotecas)
- Fontes **Inter** e **Inter Tight**, carregadas do Google Fonts
- Link de contato via `wa.me`

## Estrutura

```
.
├── index.html   (o portfólio inteiro: HTML, CSS e JavaScript)
└── README.md
```

## Observações

- Em algumas pré-visualizações (quando o arquivo é aberto dentro de outra página ou aplicativo), o navegador bloqueia a abertura automática do WhatsApp. Abrindo o arquivo direto no navegador ou publicado, funciona normalmente. O chat também mostra os botões "Abrir o WhatsApp agora" e "Copiar mensagem" como alternativa.
- As fotos ficam embutidas dentro do próprio arquivo, por isso ele é pesado para um arquivo de texto. Se quiser deixá-lo mais leve, mova as imagens para arquivos separados e aponte para elas.

## Contato

- LinkedIn: https://www.linkedin.com/in/bruno-de-moraes-mendes41a3902b2/
- GitHub: https://github.com/Mrxraes
- Ou pelo assistente da seção **Vamos conversar** no site.

---

© 2026 Bruno de Moraes Mendes. Todos os direitos reservados.
