# Acordes & Cordas - Loja de Instrumentos Musicais

Este projeto consiste no desenvolvimento de um site para uma loja de instrumentos musicais chamada Acordes & Cordas, voltado para estudantes iniciantes e músicos que procuram instrumentos e acessórios.
A página reúne um catálogo com busca e filtros em tempo real, cálculo de desconto no PIX e parcelamento, tabela de garantias, vídeos e áudio de demonstração, um afinador visual em Canvas 2D e um formulário de orçamento.
Todo o site foi feito usando apenas HTML, CSS e JavaScript puros, sem bibliotecas ou frameworks externos, aplicando o conteúdo das aulas de desenvolvimento front-end.

## Tecnologias Utilizadas

- HTML5 Semântico
- CSS3 (Flexbox, Grid e variáveis CSS)
- JavaScript puro (ES6+)
- Canvas 2D
- SVG

## Screenshots da Aplicação

### Versão Desktop
![Tela inicial e catálogo no desktop](assets/images/screenshots/desktop.png)

### Versão Mobile
![Visualização da página no celular](assets/images/screenshots/mobile.png)

## Estrutura de Arquivos

```text
projeto-integrador-frontend-NicolasCrepaldi/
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

## Como Executar

Como o projeto não usa frameworks nem dependências externas, basta abrir localmente:

1. **Com Live Server no VS Code (recomendado para carregar as legendas do vídeo):** abra a pasta do projeto no VS Code, clique com o botão direito em `index.html` e escolha **Open with Live Server**.
2. **Direto no navegador:** clique duas vezes no arquivo `index.html` para abrir no Chrome, Edge ou Firefox.

## Mapa de Requisitos da Entrega Final

| Aula | Requisito | Arquivo | Onde foi implementado |
| :--- | :--- | :--- | :--- |
| Aulas 01 e 02 | Estrutura HTML5 válida (`<!DOCTYPE html>`, `lang="pt-BR"`, `charset`, `viewport`, `<title>`) | `index.html` | Linhas 1 a 11 |
| Aula 02 | `<header>` com `<h1>` e `<nav>`, único `<main>` e `<footer>` | `index.html` | Linhas 13–53, 25 (`<h1>`), 55–377 (`<main>`), 379–393 (`<footer>`) |
| Aula 02 | Parágrafo introdutório, seções com `<h2>`, lista `<ul>`, tabela `<table>`, link externo seguro e `<img>` com `alt` | `index.html` | Linhas 60–62 (`<p>`), 65–70 (`<ul>`), 78–85 (`<img>`), 156–197 (`<table>`), 201 (`<a>`) |
| Aula 03 | Formulário com `<fieldset>`, `<legend>`, labels associados, `required`, `pattern` e `min`/`max` | `index.html` | Linhas 278–374 (`#form-encomenda`, `pattern` na linha 313, `min`/`max` nas linhas 340–341) |
| Aula 04 | `<video>` e `<audio>` com `controls`, 2 `<source>`, `poster`, `<track>` em `.vtt` e comentário sobre `preload` | `index.html` / `assets/media/legendas.vtt` | `index.html` linhas 217–240; `legendas.vtt` linhas 1–16 |
| Aula 05 | SVG inline com `viewBox`, `role="img"`, `<title>` e `aria-label` | `index.html` | Linhas 16–22 |
| Aula 05 | Canvas 2D animado com texto de fallback, `clearRect()` e `requestAnimationFrame()` | `index.html` / `js/script.js` | `index.html` linhas 249–251; `js/script.js` linhas 529–630 (`inicializarCanvasAfinador`) |
| Aula 06 | `reset.css` com `box-sizing: border-box` e reset de margens | `css/reset.css` | Linhas 2–17 |
| Aula 06 | Variáveis `:root`, fontes em `rem` comentadas, Box Model, classes, IDs, combinador `>` comentado e links LoVe/HAte | `css/style.css` | Linhas 5–26 (`:root`), 28–33 (`rem`), 54–70 (links), 150 e 508 (`>`), 301 (`#hero`), 408 (`#catalogo-instrumentos`) |
| Aulas 07 e 08 | Navbar Flexbox com `.ativo`, dropdown `:hover`, `position: sticky` comentado e menu hambúrguer | `index.html` / `css/style.css` | `index.html` linhas 29–51; `css/style.css` linhas 85–234 e 906–941 |
| Aulas 07 e 08 | Grade CSS Grid (`auto-fit, minmax(260px, 1fr)`), pseudo-classes estruturais, transições em `transform`/`opacity` e responsividade | `css/style.css` | Linhas 241–256 e 484 (transições), 471–475 (Grid), 154, 345, 491, 657 (pseudo-classes), 898–965 (`@media`) |
| Aula 09 | Cabeçalho com pseudocódigo e teste de mesa, array `const`, `if/else if/else` com `===`, `switch`, `for...of` e `while` | `js/script.js` | Linhas 1–33 (comentário/teste de mesa), 39–113 (`INSTRUMENTOS`), 141–204 (estruturas de controle) |
| Aulas 10 e 11 | Funções puras com `return`, parâmetro padrão, formatação BRL e imutabilidade | `js/script.js` | Linhas 127–138 (`formatarMoedaBRL`, `calcularPrecoPix`) e 207–236 (`obterInstrumentosFiltrados`) |
| Aula 11 | `filter`, `map`, `reduce`, DOM seguro com `createElement`, `textContent`, `replaceChildren` e `classList.add()` | `js/script.js` | Linhas 210 (`filter`), 242–331 (`criarCardInstrumento`), 333–376 (`renderizarCatalogo`) |
| Aula 12 | Controle com estado (`aria-pressed`), delegação de eventos (`closest` + `dataset`), busca em tempo real, resumo `aria-live="polite"` e sem `innerHTML` | `js/script.js` | Linhas 382–474 (`inicializarEventosCatalogo`), 356–360 (`#resumo-catalogo`), 636–682 (`inicializarFormularioEncomenda`) |

## Identificação do Autor

- **Nome:** Nicolas Crepaldi
- **RGM:** 47590459
- **Curso:** Engenharia de Software 2026.2

## Relatório de Avaliação por Pares (Peer Review)

> "No que tange às rodadas de Avaliação por Pares previstas no Guia do Aluno ao longo do semestre letivo, registro formalmente que não foi possível realizar a avaliação de colegas em ambos os ciclos pelas seguintes circunstâncias operacionais alheias à minha vontade:
> 1. **Ciclo Inicial (Início do semestre/projeto):** O colega de turma que me foi sorteado ainda não havia iniciado nem publicado o repositório do seu projeto até o prazo limite estipulado para a revisão, impossibilitando a verificação do checklist.
> 2. **Ciclo Final (Fase de consolidação):** O outro colega sorteado na segunda rodada não realizou o envio nem disponibilizou a entrega do seu projeto dentro do prazo hábil da rodada, inviabilizando novamente a aplicação da avaliação por pares."
