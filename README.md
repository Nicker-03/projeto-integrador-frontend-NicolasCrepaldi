# Acordes & Cordas — Loja de Instrumentos Musicais

O projeto **Acordes & Cordas** é uma página web desenvolvida para uma loja de instrumentos musicais e acessórios voltada tanto a estudantes iniciantes quanto a músicos que tocam em ensaios, bandas e pequenos eventos.
A aplicação apresenta o catálogo da loja com busca em tempo real, filtros por categoria e ofertas, cálculo automático de valores no PIX e parcelamento, além de tabela de garantias, demonstração em vídeo e áudio, afinador visual de ondas em Canvas 2D e formulário validado para solicitação de orçamentos.
O objetivo principal do sistema é consolidar na prática os fundamentos de estruturação semântica, estilização responsiva e programação front-end sem dependência de bibliotecas externas.

---

## Tecnologias Utilizadas

- **HTML5 Semântico**: estrutura acessível com `<header>`, `<nav>`, `<main>`, `<section>`, `<fieldset>`, `<table>`, `<video>`, `<audio>` e legendas WebVTT (`<track>`).
- **CSS3 Moderno (Flexbox & Grid)**: reset dedicado, variáveis CSS (`:root`), tipografia em `rem`, menu responsivo sticky com dropdown, grade fluida com `repeat(auto-fit, minmax(260px, 1fr))` e transições baseadas apenas em `transform` e `opacity`.
- **JavaScript Puro (ES6+)**: manipulação imutável de dados (`map`, `filter`, `reduce`), funções puras, delegação de eventos (`closest` + `dataset`), controle de estado acessível (`aria-pressed` / `aria-expanded` / `aria-live`) e renderização segura contra XSS (`createElement` + `textContent`).
- **Canvas 2D**: visualizador animado das frequências fundamentais das seis cordas do violão utilizando `requestAnimationFrame()` e `clearRect()`.
- **SVG**: logotipo vetorial responsivo inline com `viewBox`, `role="img"` e descrição acessível, além de ícone da aba do navegador.

---

## Screenshots da Aplicação

### Versão Desktop
![Visualização Desktop da loja Acordes e Cordas](assets/images/screenshots/desktop.png)

### Versão Mobile
![Visualização Mobile da loja Acordes e Cordas](assets/images/screenshots/mobile.png)

---

## Estrutura de Arquivos

```text
projeto-integrador-frontend-NicolasCrepaldi-main/
├── index.html
├── .gitignore
├── README.md
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    │   ├── icone-loja.svg
    │   ├── poster-video.jpg
    │   ├── instrumentos/
    │   │   ├── baixo-yamaha.jpg
    │   │   ├── bateria-michael.jpg
    │   │   ├── guitarra-tagima.jpg
    │   │   ├── piano-yamaha.jpg
    │   │   ├── teclado-casio.jpg
    │   │   └── violao-takamine.jpg
    │   └── screenshots/
    │       ├── desktop.png
    │       └── mobile.png
    └── media/
        ├── audio-demo.mp3
        ├── audio-demo.ogg
        ├── legendas.vtt
        ├── video-tour.mp4
        └── video-tour.webm
```

---

## Como Executar

O projeto foi construído inteiramente com HTML, CSS e JavaScript puros, não exigindo instalação de pacotes ou etapas de compilação:

1. **Via extensão Live Server no VS Code (recomendado para recursos de legenda WebVTT)**:
   - Abra a pasta raiz do projeto no Visual Studio Code.
   - Clique com o botão direito sobre o arquivo `index.html` e selecione **"Open with Live Server"**.
   - O navegador abrirá automaticamente o endereço local (ex.: `http://127.0.0.1:5500/index.html`).

2. **Execução direta pelo navegador**:
   - Localize o arquivo `index.html` na pasta raiz do projeto.
   - Dê um duplo clique sobre o arquivo para abri-lo diretamente no Google Chrome, Microsoft Edge ou Mozilla Firefox.

---

## Mapa de Requisitos da Entrega Final

| Aula / Eixo | Requisito Obrigatório | Arquivo | Linha / Função Exata |
| :--- | :--- | :--- | :--- |
| **Aulas 01 e 02** | Documento HTML5 válido (`<!DOCTYPE html>`, `lang="pt-BR"`, `charset`, `viewport`, `<title>`) | `index.html` | Linhas 1–11 |
| **Aula 02** | `<header>` com `<h1>` do nome da loja e `<nav>`, único `<main>` e `<footer>` institucional | `index.html` | Linhas 13–53 (`<header>`), 25 (`<h1>`), 55–377 (`<main>`), 379–393 (`<footer>`) |
| **Aula 02** | Parágrafo introdutório, 2+ `<section>` com `<h2>` sem pular níveis, `<ul>` (3+ itens), `<table>` (`<thead>`/`<tbody>`), link externo seguro (`target="_blank"` + `rel="noopener noreferrer"`) e `<img>` com `alt` | `index.html` | Linhas 60–62 (`<p>`), 65–70 (`<ul>`), 78–85 (`<img>`), 156–197 (`<table>`), 201 (`<a>` externo) |
| **Aula 03** | Formulário com `<fieldset>` e `<legend>`, 4+ campos com `<label for>` + `id`, `required` (2+), validação `pattern` e `min`/`max`, botões semânticos `<button>` | `index.html` | Linhas 278–374 (`#form-encomenda`, `pattern` na linha 313, `min`/`max` nas linhas 340–341) |
| **Aula 04** | Multimídia `<video>` e `<audio>` com `controls`, 2 `<source>` de fallback, `poster`, `<track kind="subtitles">` (3+ blocos em `.vtt`) e comentário sobre `preload` | `index.html` / `assets/media/legendas.vtt` | `index.html` linhas 217–240; `legendas.vtt` linhas 1–16 (4 blocos de tempo) |
| **Aula 05** | SVG inline responsivo (`viewBox`, `role="img"`, `<title>` e `aria-label`) | `index.html` | Linhas 16–22 |
| **Aula 05** | Canvas 2D interativo com texto de fallback, `getContext('2d')`, `clearRect()` e `requestAnimationFrame()` | `index.html` / `js/script.js` | `index.html` linhas 249–251; `js/script.js` linhas 529–630 (`inicializarCanvasAfinador` / `desenharOnda`) |
| **Aula 06** | `reset.css` global com `box-sizing: border-box` e zeragem de margens/espaçamentos | `css/reset.css` | Linhas 2–17 |
| **Aula 06** | 5+ variáveis em `:root`, todo `font-size` em `rem` (com comentário de acessibilidade), Box Model, classes reutilizáveis, IDs (`#hero`, `#catalogo-instrumentos`), combinador `>` comentado e links LoVe/HAte | `css/style.css` | Linhas 5–26 (`:root`), 28–33 (`rem`), 54–70 (LoVe/HAte), 150 e 508 (combinador `>`), 301 (`#hero`), 408 (`#catalogo-instrumentos`) |
| **Aulas 07 e 08** | Navbar em Flexbox com `.ativo`, dropdown `:hover` (`position: relative`), `position: sticky` com comentário de stacking context (`z-index`) e botão hambúrguer acessível | `index.html` / `css/style.css` | `index.html` linhas 29–51; `css/style.css` linhas 85–234 e 906–941 |
| **Aulas 07 e 08** | Grade em CSS Grid `repeat(auto-fit, minmax(260px, 1fr))`, pseudo-classes estruturais (`:first-child`, `:nth-child(even)`, `:last-child`), animações apenas em `transform`/`opacity` (comentário sobre reflow) e responsividade | `css/style.css` | Linhas 241–256 e 484 (`transform`/`opacity`), 471–475 (Grid), 154, 345, 491, 657 (pseudo-classes), 898–965 (`@media`) |
| **Aula 09** | Cabeçalho estruturado, pseudocódigo, teste de mesa, base `const` com 5+ objetos, `if / else if / else` estrito (`===`), `switch` com `break`/`default`, `for...of` e `while` dinâmico | `js/script.js` | Linhas 1–33 (cabeçalho/teste de mesa), 39–113 (`INSTRUMENTOS`), 141–157 (`while` em `calcularParcelamentoSemJuros`), 160–177 (`if/else if/else` em `classificarDisponibilidadeEstoque`), 180–191 (`switch` em `obterRotuloCategoria`), 194–204 (`for...of` em `contarDestaquesVisiveis`) |
| **Aulas 10 e 11** | Funções puras e modulares com `return`, parâmetro padrão, formatação BRL e imutabilidade dos dados | `js/script.js` | Linhas 127–132 (`formatarMoedaBRL`), 135–138 (`calcularPrecoPix`), 207–236 (`obterInstrumentosFiltrados`) |
| **Aula 11** | Uso de `filter`, `map` e `reduce`, criação segura via `createElement` + `textContent` + `replaceChildren` em seção validada e `classList.add()` | `js/script.js` | Linhas 210 (`filter`), 242–331 (`criarCardInstrumento`), 333–376 (`renderizarCatalogo` com `reduce`, `map` e `replaceChildren`) |
| **Aula 12** | Botão com estado (`aria-pressed` dinâmico e suporte a teclado), delegação de eventos única (`closest('button')` + `dataset`), busca em tempo real (`input`/`change`), resumo `aria-live="polite"` e blindagem contra XSS (zero `innerHTML`) | `js/script.js` | Linhas 382–474 (`inicializarEventosCatalogo`), 419–434 (`aria-pressed`), 437–473 (delegação em `#grade-catalogo`), 356–360 (`#resumo-catalogo`), 636–682 (`inicializarFormularioEncomenda`) |

---

## Identificação do Autor

- **Nome do Estudante:** Nicolas Crepaldi
- **RGM:** 47590459
- **Curso:** Engenharia de Software 2026.2

---

## Relatório de Avaliação por Pares (Peer Review)

> "No que tange às rodadas de Avaliação por Pares previstas no Guia do Aluno ao longo do semestre letivo, registro formalmente que não foi possível realizar a avaliação de colegas em ambos os ciclos pelas seguintes circunstâncias operacionais alheias à minha vontade:
> 1. **Ciclo Inicial (Início do semestre/projeto):** O colega de turma que me foi sorteado ainda não havia iniciado nem publicado o repositório do seu projeto até o prazo limite estipulado para a revisão, impossibilitando a verificação do checklist.
> 2. **Ciclo Final (Fase de consolidação):** O outro colega sorteado na segunda rodada não realizou o envio nem disponibilizou a entrega do seu projeto dentro do prazo hábil da rodada, inviabilizando novamente a aplicação da avaliação por pares."
