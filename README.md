# Portfólio · Bruno de Moraes Mendes

Portfólio pessoal de desenvolvedor full stack feito com **React + Vite**, animações com **Motion** (`motion/react`) e tema verde eletrizante e preto.

## Rodar

```
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist (a Vercel detecta o Vite sozinha)
```

## Onde editar

| O que mudar | Arquivo |
| --- | --- |
| WhatsApp, LinkedIn, GitHub, mensagem do WhatsApp | `src/data.js` (`WHATSAPP`, `LINKEDIN`, `GITHUB`, `MENSAGEM`) |
| Projetos (copie um bloco de `PROJETOS`; imagem em `public/projetos/`) | `src/data.js` |
| Respostas do assistente | `src/data.js` (`BASE`) |
| Cores | `src/styles.css` (variáveis em `:root`) |

Nos projetos, clicar no notebook alterna um estado `aberto` (true/false) que mostra ou esconde os links.
