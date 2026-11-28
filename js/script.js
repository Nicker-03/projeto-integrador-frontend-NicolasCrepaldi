/*
 * ============================================================================
 * PROJETO INTEGRADOR FRONT-END - ACORDES & CORDAS
 * Aluno: Nicolas Crepaldi | RGM: 47590459 | Engenharia de Software 2026.2
 * ============================================================================
 * TEMA: Catálogo interativo, orçamento e afinador visual de loja de instrumentos.
 * ENTRADA: Termo digitado na busca, seleção de categoria/ordenação, clique no
 *          botão de ofertas, interações nos cards e dados do formulário.
 * PROCESSAMENTO: Filtragem imutável da lista de instrumentos, cálculo de desconto
 *                no PIX e parcelas sem juros, classificação de estoque e soma de
 *                totais com map, filter e reduce.
 * SAÍDA ESPERADA: Renderização segura dos cards no DOM (via createElement e
 *                 textContent), resumo atualizado com aria-live, gráfico de onda
 *                 em Canvas 2D e confirmação validada de encomenda.
 *
 * PSEUDOCÓDIGO:
 * 1. Definir lista constante de instrumentos e objeto de estado inicial da página.
 * 2. Ler filtros ativos (texto da busca, categoria escolhida, ordem e modo oferta).
 * 3. Filtrar e ordenar os instrumentos sem alterar o array original de dados.
 * 4. Para cada instrumento filtrado, calcular valor no PIX, parcelas e status de estoque.
 * 5. Construir os elementos HTML de cada card usando createElement e textContent.
 * 6. Calcular quantidade de itens e valor total visível com reduce e atualizar resumo.
 * 7. Escutar eventos de filtro, delegação de clique na grade, formulário e Canvas 2D.
 *
 * TESTE DE MESA (3 primeiras voltas do processamento sobre INSTRUMENTOS sem filtro):
 * +-------+--------------------------------------+-----------+----------+----------------+------------------+
 * | Volta | Instrumento                          | Categoria | Estoque  | Acum. Unidades | Soma Preços (R$) |
 * +-------+--------------------------------------+-----------+----------+----------------+------------------+
 * |   1   | Violão Eletroacústico Takamine GD11  | cordas    | 6 (OK)   |       6        |     1890.00      |
 * |   2   | Guitarra Tagima TG-530 Stratocaster  | cordas    | 8 (OK)   |      14        |     3040.00      |
 * |   3   | Contrabaixo Yamaha TRBX174           | cordas    | 2 (Baixo)|      16        |     5230.00      |
 * +-------+--------------------------------------+-----------+----------+----------------+------------------+
 * ============================================================================
 */

'use strict';

/* Base de dados imutável com 6 instrumentos musicais */
const INSTRUMENTOS = Object.freeze([
    Object.freeze({
        id: 1,
        nome: 'Violão Eletroacústico Takamine GD11',
        marca: 'Takamine',
        categoria: 'cordas',
        preco: 1890.00,
        estoque: 6,
        emDestaque: true,
        emPromocao: true,
        imagem: 'assets/images/instrumentos/violao-takamine.jpg',
        alt: 'Violão eletroacústico Takamine GD11 com tampo em madeira natural'
    }),
    Object.freeze({
        id: 2,
        nome: 'Guitarra Tagima TG-530 Stratocaster',
        marca: 'Tagima',
        categoria: 'cordas',
        preco: 1150.00,
        estoque: 8,
        emDestaque: true,
        emPromocao: false,
        imagem: 'assets/images/instrumentos/guitarra-tagima.jpg',
        alt: 'Guitarra elétrica Tagima TG-530 modelo Stratocaster sunburst'
    }),
    Object.freeze({
        id: 3,
        nome: 'Contrabaixo Yamaha TRBX174',
        marca: 'Yamaha',
        categoria: 'cordas',
        preco: 2190.00,
        estoque: 2,
        emDestaque: false,
        emPromocao: true,
        imagem: 'assets/images/instrumentos/baixo-yamaha.jpg',
        alt: 'Contrabaixo elétrico Yamaha TRBX174 preto de quatro cordas'
    }),
    Object.freeze({
        id: 4,
        nome: 'Teclado Arranjador Casio CT-S300',
        marca: 'Casio',
        categoria: 'teclas',
        preco: 1390.00,
        estoque: 5,
        emDestaque: true,
        emPromocao: false,
        imagem: 'assets/images/instrumentos/teclado-casio.jpg',
        alt: 'Teclado musical portátil Casio CT-S300 preto com 61 teclas'
    }),
    Object.freeze({
        id: 5,
        nome: 'Piano Digital Yamaha P-45',
        marca: 'Yamaha',
        categoria: 'teclas',
        preco: 3850.00,
        estoque: 1,
        emDestaque: false,
        emPromocao: true,
        imagem: 'assets/images/instrumentos/piano-yamaha.jpg',
        alt: 'Piano digital Yamaha P-45 preto de 88 teclas apoiado em suporte'
    }),
    Object.freeze({
        id: 6,
        nome: 'Bateria Acústica Michael Classic Pro',
        marca: 'Michael',
        categoria: 'percussao',
        preco: 3490.00,
        estoque: 3,
        emDestaque: false,
        emPromocao: false,
        imagem: 'assets/images/instrumentos/bateria-michael.jpg',
        alt: 'Bateria acústica completa Michael Classic Pro na cor vinho com pratos'
    })
]);

/* Estado central reativo da interface */
const estadoLoja = {
    termoBusca: '',
    categoria: 'todos',
    ordenacao: 'padrao',
    apenasPromocao: false,
    idsInteresse: []
};

/* ============================================================================
   1. FUNÇÕES PURAS DE CÁLCULO, CLASSIFICAÇÃO E FORMATAÇÃO (Aulas 09, 10 e 11)
   ============================================================================ */

function formatarMoedaBRL(valor) {
    return valor.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}

/* Função pura de cálculo com parâmetro padrão (8% de desconto para pagamento via PIX) */
function calcularPrecoPix(precoTabela, percentualDesconto = 0.08) {
    const valorFinal = precoTabela * (1 - percentualDesconto);
    return Number(valorFinal.toFixed(2));
}

/* Uso de laço while com condição dinamicamente atualizada e parâmetros padrão */
function calcularParcelamentoSemJuros(precoTabela, maxParcelas = 10, parcelaMinima = 150) {
    let numeroParcelas = 1;
    let tentativa = 1;

    while (tentativa <= maxParcelas) {
        if (precoTabela / tentativa >= parcelaMinima) {
            numeroParcelas = tentativa;
        }
        tentativa += 1;
    }

    const valorParcela = Number((precoTabela / numeroParcelas).toFixed(2));
    return {
        parcelas: numeroParcelas,
        valorParcela: valorParcela
    };
}

/* Cadeia if / else if / else com 3 faixas de classificação e comparação estrita === */
function classificarDisponibilidadeEstoque(quantidade) {
    if (quantidade === 0) {
        return {
            rotulo: 'Indisponível no momento',
            classeCss: 'estoque-esgotado'
        };
    } else if (quantidade === 1 || quantidade === 2) {
        return {
            rotulo: `Últimas unidades (${quantidade} em estoque)`,
            classeCss: 'estoque-baixo'
        };
    } else {
        return {
            rotulo: `Pronta entrega (${quantidade} unidades)`,
            classeCss: 'estoque-disponivel'
        };
    }
}

/* Instrução switch completa com break em todos os casos e default */
function obterRotuloCategoria(codigoCategoria) {
    switch (codigoCategoria) {
        case 'cordas':
            return 'Cordas';
        case 'teclas':
            return 'Teclas';
        case 'percussao':
            return 'Percussão';
        default:
            return 'Outros';
    }
}

/* Uso de laço for...of com contadores para levantar quantos itens em destaque estão visíveis */
function contarDestaquesVisiveis(listaInstrumentos) {
    let totalDestaques = 0;

    for (const item of listaInstrumentos) {
        if (item.emDestaque === true) {
            totalDestaques += 1;
        }
    }

    return totalDestaques;
}

/* Filtragem e ordenação imutáveis sem modificar o array INSTRUMENTOS original */
function obterInstrumentosFiltrados(listaOriginal, estadoAtual) {
    const buscaNormalizada = estadoAtual.termoBusca.trim().toLowerCase();

    const filtrados = listaOriginal.filter((instrumento) => {
        const atendeCategoria =
            estadoAtual.categoria === 'todos' ||
            instrumento.categoria === estadoAtual.categoria;

        const atendePromocao =
            estadoAtual.apenasPromocao === false ||
            instrumento.emPromocao === true;

        const textoAlvo = `${instrumento.nome} ${instrumento.marca}`.toLowerCase();
        const atendeBusca =
            buscaNormalizada === '' ||
            textoAlvo.includes(buscaNormalizada);

        return atendeCategoria && atendePromocao && atendeBusca;
    });

    const copiaOrdenada = [...filtrados];

    if (estadoAtual.ordenacao === 'menor-preco') {
        copiaOrdenada.sort((a, b) => a.preco - b.preco);
    } else if (estadoAtual.ordenacao === 'maior-preco') {
        copiaOrdenada.sort((a, b) => b.preco - a.preco);
    }

    return copiaOrdenada;
}

/* ============================================================================
   2. CRIAÇÃO SEGURA DE ELEMENTOS DOM E RENDERIZAÇÃO (Aulas 11 e 12)
   ============================================================================ */

function criarCardInstrumento(instrumento, marcadoComoInteresse) {
    const artigo = document.createElement('article');
    artigo.classList.add('card-instrumento');

    const caixaImagem = document.createElement('div');
    caixaImagem.classList.add('card-imagem-box');

    const imagem = document.createElement('img');
    imagem.src = instrumento.imagem;
    imagem.alt = instrumento.alt;
    imagem.width = 400;
    imagem.height = 300;
    imagem.loading = 'lazy';
    caixaImagem.append(imagem);

    const corpo = document.createElement('div');
    corpo.classList.add('card-corpo');

    const linhaBadges = document.createElement('div');
    linhaBadges.classList.add('card-topo-badges');

    const badgeCategoria = document.createElement('span');
    badgeCategoria.classList.add('badge-categoria');
    badgeCategoria.textContent = obterRotuloCategoria(instrumento.categoria);
    linhaBadges.append(badgeCategoria);

    if (instrumento.emPromocao === true) {
        const badgeOferta = document.createElement('span');
        badgeOferta.classList.add('badge-oferta');
        badgeOferta.textContent = 'Oferta da semana';
        linhaBadges.append(badgeOferta);
    }

    const titulo = document.createElement('h3');
    titulo.classList.add('card-titulo');
    titulo.textContent = instrumento.nome;

    const marca = document.createElement('p');
    marca.classList.add('card-marca');
    marca.textContent = `Marca: ${instrumento.marca}`;

    const precoCheio = document.createElement('p');
    precoCheio.classList.add('card-preco-cheio');
    precoCheio.textContent = formatarMoedaBRL(instrumento.preco);

    const valorPix = calcularPrecoPix(instrumento.preco);
    const precoPix = document.createElement('p');
    precoPix.classList.add('card-preco-pix');
    precoPix.textContent = `${formatarMoedaBRL(valorPix)} à vista no PIX (8% off)`;

    const dadosParcelas = calcularParcelamentoSemJuros(instrumento.preco);
    const parcelamento = document.createElement('p');
    parcelamento.classList.add('card-parcelamento');
    parcelamento.textContent = `ou até ${dadosParcelas.parcelas}x de ${formatarMoedaBRL(dadosParcelas.valorParcela)} sem juros`;

    const dadosEstoque = classificarDisponibilidadeEstoque(instrumento.estoque);
    const statusEstoque = document.createElement('p');
    statusEstoque.classList.add('status-estoque', dadosEstoque.classeCss);
    statusEstoque.textContent = dadosEstoque.rotulo;

    const acoes = document.createElement('div');
    acoes.classList.add('card-acoes');

    const btnInteresse = document.createElement('button');
    btnInteresse.type = 'button';
    btnInteresse.classList.add('btn-card', 'btn-interesse');
    btnInteresse.dataset.id = String(instrumento.id);
    btnInteresse.dataset.acao = 'interesse';
    btnInteresse.setAttribute('aria-pressed', String(marcadoComoInteresse));

    if (marcadoComoInteresse === true) {
        btnInteresse.classList.add('selecionado');
        btnInteresse.textContent = 'Salvo na lista';
    } else {
        btnInteresse.textContent = 'Salvar interesse';
    }

    const btnEncomendar = document.createElement('button');
    btnEncomendar.type = 'button';
    btnEncomendar.classList.add('btn-card', 'btn-encomendar-card');
    btnEncomendar.dataset.id = String(instrumento.id);
    btnEncomendar.dataset.acao = 'encomendar';
    btnEncomendar.textContent = 'Orçar este item';

    acoes.append(btnInteresse, btnEncomendar);
    corpo.append(linhaBadges, titulo, marca, precoCheio, precoPix, parcelamento, statusEstoque, acoes);
    artigo.append(caixaImagem, corpo);

    return artigo;
}

function renderizarCatalogo() {
    const secaoCatalogo = document.getElementById('catalogo-instrumentos');
    const gradeCatalogo = document.getElementById('grade-catalogo');
    const resumoCatalogo = document.getElementById('resumo-catalogo');

    if (!secaoCatalogo || !gradeCatalogo || !resumoCatalogo) {
        return;
    }

    const listaVisivel = obterInstrumentosFiltrados(INSTRUMENTOS, estadoLoja);

    /* Uso de reduce para consolidar unidades em estoque e valor somado dos itens exibidos */
    const totaisVisiveis = listaVisivel.reduce(
        (acumulador, item) => ({
            unidades: acumulador.unidades + item.estoque,
            somaValores: acumulador.somaValores + item.preco
        }),
        { unidades: 0, somaValores: 0 }
    );

    const qtdDestaques = contarDestaquesVisiveis(listaVisivel);
    const qtdSalvos = estadoLoja.idsInteresse.length;

    resumoCatalogo.textContent =
        `Exibindo ${listaVisivel.length} de ${INSTRUMENTOS.length} instrumentos ` +
        `(${totaisVisiveis.unidades} unidades no estoque | Soma de tabela: ${formatarMoedaBRL(totaisVisiveis.somaValores)} | ` +
        `${qtdDestaques} em destaque | ${qtdSalvos} salvos na sua lista).`;

    if (listaVisivel.length === 0) {
        const avisoVazio = document.createElement('p');
        avisoVazio.classList.add('aviso-sem-resultados');
        avisoVazio.textContent = 'Nenhum instrumento encontrado para os filtros selecionados. Tente buscar outro termo ou limpar o filtro de ofertas.';
        gradeCatalogo.replaceChildren(avisoVazio);
        return;
    }

    /* Uso de map para transformar os objetos de dados em nós DOM seguros */
    const elementosCards = listaVisivel.map((instrumento) => {
        const jaMarcado = estadoLoja.idsInteresse.includes(instrumento.id);
        return criarCardInstrumento(instrumento, jaMarcado);
    });

    gradeCatalogo.replaceChildren(...elementosCards);
}

/* ============================================================================
   3. EVENTOS DO CATÁLOGO, DELEGAÇÃO E MENU RESPONSIVO (Aula 12)
   ============================================================================ */

function inicializarEventosCatalogo() {
    const campoBusca = document.getElementById('campo-busca');
    const filtroCategoria = document.getElementById('filtro-categoria');
    const filtroOrdem = document.getElementById('filtro-ordem');
    const btnPromocao = document.getElementById('btn-filtro-promocao');
    const gradeCatalogo = document.getElementById('grade-catalogo');
    const selectFormulario = document.getElementById('instrumento-interesse');
    const campoNomeCliente = document.getElementById('nome-cliente');
    const secaoEncomenda = document.getElementById('contato-encomenda');

    if (campoBusca) {
        campoBusca.addEventListener('input', (evento) => {
            estadoLoja.termoBusca = evento.target.value;
            renderizarCatalogo();
        });

        campoBusca.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && campoBusca.value !== '') {
                campoBusca.value = '';
                estadoLoja.termoBusca = '';
                renderizarCatalogo();
            }
        });
    }

    if (filtroCategoria) {
        filtroCategoria.addEventListener('change', (evento) => {
            estadoLoja.categoria = evento.target.value;
            renderizarCatalogo();
        });
    }

    if (filtroOrdem) {
        filtroOrdem.addEventListener('change', (evento) => {
            estadoLoja.ordenacao = evento.target.value;
            renderizarCatalogo();
        });
    }

    if (btnPromocao) {
        btnPromocao.addEventListener('click', () => {
            estadoLoja.apenasPromocao = !estadoLoja.apenasPromocao;
            btnPromocao.setAttribute('aria-pressed', String(estadoLoja.apenasPromocao));
            renderizarCatalogo();
        });

        btnPromocao.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && estadoLoja.apenasPromocao === true) {
                estadoLoja.apenasPromocao = false;
                btnPromocao.setAttribute('aria-pressed', String(false));
                renderizarCatalogo();
            }
        });
    }

    /* Delegação de eventos: um único ouvinte no contêiner pai da grade */
    if (gradeCatalogo) {
        gradeCatalogo.addEventListener('click', (evento) => {
            const botaoClicado = evento.target.closest('button');
            if (!botaoClicado) {
                return;
            }

            const idInstrumento = Number(botaoClicado.dataset.id);
            const acao = botaoClicado.dataset.acao;
            const instrumentoAlvo = INSTRUMENTOS.find((item) => item.id === idInstrumento);

            if (!instrumentoAlvo) {
                return;
            }

            if (acao === 'interesse') {
                const jaExiste = estadoLoja.idsInteresse.includes(idInstrumento);
                if (jaExiste) {
                    estadoLoja.idsInteresse = estadoLoja.idsInteresse.filter((id) => id !== idInstrumento);
                } else {
                    estadoLoja.idsInteresse = [...estadoLoja.idsInteresse, idInstrumento];
                }
                renderizarCatalogo();
            } else if (acao === 'encomendar') {
                if (selectFormulario) {
                    selectFormulario.value = instrumentoAlvo.nome;
                }
                if (secaoEncomenda) {
                    secaoEncomenda.scrollIntoView({ behavior: 'smooth' });
                }
                if (campoNomeCliente) {
                    campoNomeCliente.focus({ preventScroll: true });
                }
            }
        });
    }
}

function inicializarNavegacaoMenu() {
    const btnMenuMobile = document.getElementById('btn-menu-mobile');
    const navegacao = document.querySelector('.navegacao-principal');
    const linksMenu = document.querySelectorAll('.nav-link');
    const linksCategoriaSubmenu = document.querySelectorAll('[data-categoria-menu]');
    const filtroCategoria = document.getElementById('filtro-categoria');

    if (btnMenuMobile && navegacao) {
        btnMenuMobile.addEventListener('click', () => {
            const novoEstado = !navegacao.classList.contains('aberto');
            navegacao.classList.toggle('aberto', novoEstado);
            btnMenuMobile.setAttribute('aria-expanded', String(novoEstado));
            btnMenuMobile.setAttribute('aria-label', novoEstado ? 'Fechar menu' : 'Abrir menu');
        });

        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && navegacao.classList.contains('aberto')) {
                navegacao.classList.remove('aberto');
                btnMenuMobile.setAttribute('aria-expanded', String(false));
                btnMenuMobile.setAttribute('aria-label', 'Abrir menu');
                btnMenuMobile.focus();
            }
        });
    }

    linksMenu.forEach((link) => {
        link.addEventListener('click', () => {
            linksMenu.forEach((item) => item.classList.remove('ativo'));
            link.classList.add('ativo');

            if (navegacao && btnMenuMobile && navegacao.classList.contains('aberto')) {
                navegacao.classList.remove('aberto');
                btnMenuMobile.setAttribute('aria-expanded', String(false));
            }
        });
    });

    linksCategoriaSubmenu.forEach((linkSub) => {
        linkSub.addEventListener('click', () => {
            const categoriaEscolhida = linkSub.dataset.categoriaMenu;
            if (categoriaEscolhida && filtroCategoria) {
                estadoLoja.categoria = categoriaEscolhida;
                filtroCategoria.value = categoriaEscolhida;
                renderizarCatalogo();
            }
        });
    });
}

/* ============================================================================
   4. AFINADOR VISUAL INTERATIVO EM CANVAS 2D (Aula 05)
   ============================================================================ */

function inicializarCanvasAfinador() {
    const canvas = document.getElementById('canvas-afinador');
    const containerCordas = document.querySelector('.botoes-cordas');
    const leituraFrequencia = document.getElementById('leitura-frequencia');
    const btnPausar = document.getElementById('btn-pausar-onda');

    if (!canvas) {
        return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        return;
    }

    const estadoAfinador = {
        nota: '6ª Mi (E2)',
        frequencia: 82.4,
        fase: 0,
        pausado: false
    };

    function desenharOnda() {
        const largura = canvas.width;
        const altura = canvas.height;
        const centroY = altura / 2;

        /* Limpa integralmente o quadro anterior evitando sobreposição visual */
        ctx.clearRect(0, 0, largura, altura);

        /* Grade de referência de fundo */
        ctx.strokeStyle = '#382f2a';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, centroY);
        ctx.lineTo(largura, centroY);
        ctx.stroke();

        /* Onda senoidal proporcional à frequência da corda escolhida */
        const ciclosNaTela = estadoAfinador.frequencia / 42;
        const amplitude = 52;

        ctx.strokeStyle = '#d4894a';
        ctx.lineWidth = 2.6;
        ctx.beginPath();

        for (let x = 0; x <= largura; x += 2) {
            const progresso = x / largura;
            const envelopeBorda = Math.sin(progresso * Math.PI);
            const angulo = progresso * Math.PI * 2 * ciclosNaTela + estadoAfinador.fase;
            const y = centroY + Math.sin(angulo) * amplitude * envelopeBorda;

            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        ctx.stroke();

        /* Legenda interna no canto do visor */
        ctx.fillStyle = '#f3eee8';
        ctx.font = '600 14px "Segoe UI", sans-serif';
        ctx.fillText(`${estadoAfinador.nota} — ${estadoAfinador.frequencia.toFixed(1)} Hz`, 14, 24);

        if (estadoAfinador.pausado === false) {
            estadoAfinador.fase += 0.06 + (estadoAfinador.frequencia / 3500);
        }

        requestAnimationFrame(desenharOnda);
    }

    if (containerCordas) {
        containerCordas.addEventListener('click', (evento) => {
            const botao = evento.target.closest('button');
            if (!botao || !botao.dataset.freq) {
                return;
            }

            const botoes = containerCordas.querySelectorAll('.btn-corda');
            botoes.forEach((b) => b.classList.remove('ativo'));
            botao.classList.add('ativo');

            estadoAfinador.nota = botao.dataset.nota || 'Corda';
            estadoAfinador.frequencia = Number(botao.dataset.freq);

            if (leituraFrequencia) {
                leituraFrequencia.textContent = `Corda selecionada: ${estadoAfinador.nota} — ${estadoAfinador.frequencia.toFixed(1)} Hz`;
            }
        });
    }

    if (btnPausar) {
        btnPausar.addEventListener('click', () => {
            estadoAfinador.pausado = !estadoAfinador.pausado;
            btnPausar.setAttribute('aria-pressed', String(estadoAfinador.pausado));
            btnPausar.textContent = estadoAfinador.pausado ? 'Retomar animação' : 'Pausar animação';
        });
    }

    requestAnimationFrame(desenharOnda);
}

/* ============================================================================
   5. VALIDAÇÃO E TRATAMENTO SEGURO DO FORMULÁRIO DE ENCOMENDA (Aula 03 / 12)
   ============================================================================ */

function inicializarFormularioEncomenda() {
    const formulario = document.getElementById('form-encomenda');
    const paragrafoRetorno = document.getElementById('mensagem-retorno-form');

    if (!formulario || !paragrafoRetorno) {
        return;
    }

    formulario.addEventListener('submit', (evento) => {
        evento.preventDefault();

        if (!formulario.checkValidity()) {
            paragrafoRetorno.className = 'retorno-formulario retorno-erro';
            paragrafoRetorno.textContent = 'Por favor, confira os campos obrigatórios destacados antes de enviar.';
            formulario.reportValidity();
            return;
        }

        const nome = document.getElementById('nome-cliente').value.trim();
        const instrumento = document.getElementById('instrumento-interesse').value;
        const quantidade = Number(document.getElementById('quantidade-item').value);
        const pagamento = document.getElementById('modalidade-pagamento').value;

        let textoPagamento = 'Boleto bancário';
        if (pagamento === 'pix') {
            textoPagamento = 'PIX à vista (com 8% de desconto)';
        } else if (pagamento === 'cartao') {
            textoPagamento = 'Cartão de crédito parcelado';
        }

        /* Uso estrito de textContent para prevenir injeção de HTML/scripts (XSS) */
        paragrafoRetorno.className = 'retorno-formulario retorno-sucesso';
        paragrafoRetorno.textContent =
            `Solicitação registrada com sucesso, ${nome}! Recebemos seu interesse em ${quantidade} unidade(s) de "${instrumento}" (${textoPagamento}). Nossa equipe retornará por e-mail.`;

        formulario.reset();
    });

    const botaoLimpar = formulario.querySelector('button[type="reset"]');
    if (botaoLimpar) {
        botaoLimpar.addEventListener('click', () => {
            paragrafoRetorno.className = 'retorno-formulario';
            paragrafoRetorno.textContent = '';
        });
    }
}

/* Inicialização da página */
renderizarCatalogo();
inicializarEventosCatalogo();
inicializarNavegacaoMenu();
inicializarCanvasAfinador();
inicializarFormularioEncomenda();
