# Portfólio · Bruno de Moraes Mendes

Portfólio pessoal de sites e sistemas sob medida. É uma página única, feita só com **HTML, CSS e JavaScript puro**, sem frameworks, sem build e sem dependências para instalar. Basta abrir o arquivo no navegador.

## O que tem na página

- **Topo (hero):** apresentação, botões de ação e ilustração.
- **Exemplos interativos:** mostruário que alterna entre uma landing page, um sistema e uma loja online.
- **Projetos recentes:** cards com filtro por tipo (landing page, sistema, loja) e faixa 3D que acompanha a rolagem.
- **Sobre mim** e **Habilidades:** texto de apresentação e tecnologias por área.
- **Agende uma conversa:** mini chatbot que coleta nome, assunto, dia, horário e detalhes, responde dúvidas no meio da conversa e, no final, abre o WhatsApp com a mensagem pronta.
- **Dúvidas frequentes** e **rodapé**.
- Layout pensado primeiro para celular, tema escuro (preto com vermelho) e elementos que surgem conforme a rolagem.

## Como usar

1. Baixe o arquivo `portfolio.html`.
2. Abra com dois cliques no navegador. Pronto.

Para editar, abra o arquivo em qualquer editor de texto (por exemplo, o VS Code) e salve. Atualize a página no navegador para ver a mudança.

## Onde editar cada coisa

Tudo fica dentro do próprio `portfolio.html`. Procure pelos nomes abaixo (Ctrl+F).

| O que mudar | O que procurar no arquivo |
| --- | --- |
| Número do WhatsApp | `const WHATSAPP` (só dígitos, com código do país e DDD) |
| Texto da mensagem enviada ao WhatsApp | `const MENSAGEM` |
| Projetos mostrados na página | `const PROJETOS` (copie um bloco `{ ... }`, cole abaixo e troque os textos) |
| Imagens ilustradas dos projetos | `const ARTES` |
| Perguntas e respostas que o chatbot entende | `const BASE` (cada assunto tem `chaves` e `resposta`) |
| Perguntas que o chat de agendamento faz | `const PASSOS` (cada item é uma pergunta, com a função que valida a resposta) |
| Horários e assuntos oferecidos no chat | `HORARIOS` e `ASSUNTOS` |
| Dúvidas frequentes | seção `id="duvidas"` |
| Textos de "Sobre mim" e "Habilidades" | seções `id="sobre"` e `id="habilidades"` |
| Cores | bloco `:root { ... }` no começo do CSS (`--brand`, `--bg`, `--ink`...) |

### Como o chatbot funciona

Ele não usa inteligência artificial: funciona por regras. Isso deixa tudo gratuito, rápido e fácil de entender.

1. A frase digitada é "limpa" (letras minúsculas, sem acentos).
2. Cada assunto da `BASE` ganha pontos pelas palavras-chave que aparecem na frase.
3. O assunto com mais pontos responde. Se nenhum pontuar, o bot sugere falar pelo WhatsApp.

Para ensinar algo novo ao bot, copie um bloco da `BASE`, troque as `chaves` e a `resposta`, e salve.

### Como o WhatsApp é aberto

O endereço é montado assim: `https://wa.me/<número>?text=<mensagem>`. A mensagem vai pronta, e quem envia é a própria pessoa, tocando em enviar dentro do WhatsApp. Nada é guardado no site.

O botão flutuante "Chamar no WhatsApp" só leva até a seção de agendamento, e o chat de lá cuida do resto.

## Publicar na internet

**Vercel (ou Netlify):**

1. Renomeie `portfolio.html` para `index.html`.
2. Coloque o arquivo em um repositório no GitHub.
3. Na Vercel, importe o repositório e publique. Não precisa configurar nada.

**GitHub Pages:** com o arquivo como `index.html` na raiz do repositório, ative o Pages em *Settings → Pages*.

## Tecnologias

- HTML5, CSS3 e JavaScript (sem bibliotecas)
- Fontes **Sora** e **Source Sans 3**, carregadas do Google Fonts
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

Fale comigo pelo chat da seção **Agende uma conversa** no site.

---

© 2026 Bruno de Moraes Mendes. Todos os direitos reservados.
