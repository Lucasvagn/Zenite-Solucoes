// =========================================================
// ZÊNITE SOLUÇÕES - NAVEGAÇÃO, INTERATIVIDADE E CATÁLOGO
// =========================================================

const WHATSAPP_ZENITE = '5575999355401';

// 1. Menu Mobile (abre/fecha no celular e fecha ao clicar num link)
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// 2. Contador de Estatísticas (anima uma única vez ao entrar na tela)
const counters = document.querySelectorAll('.counter');
let counted = false;

const runCounters = () => {
    counters.forEach(counter => {
        const target = Number(counter.getAttribute('data-target')) || 0;
        const duration = 900;
        const stepTime = 20;
        const totalSteps = Math.max(1, Math.floor(duration / stepTime));
        let currentStep = 0;

        const timer = setInterval(() => {
            currentStep += 1;
            const value = Math.round((target * currentStep) / totalSteps);
            counter.textContent = currentStep >= totalSteps ? target : value;
            if (currentStep >= totalSteps) clearInterval(timer);
        }, stepTime);
    });
};

const checkCountersVisibility = () => {
    const heroStats = document.querySelector('.hero-stats');
    if (!heroStats || counted) return;

    const top = heroStats.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.95) {
        counted = true;
        runCounters();
    }
};

if (counters.length > 0) {
    window.addEventListener('scroll', checkCountersVisibility, { passive: true });
    window.addEventListener('load', checkCountersVisibility);
}

// 3. Revelação suave das seções no scroll (IntersectionObserver)
const revealElements = document.querySelectorAll('.reveal');
if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            });
        },
        { threshold: 0.12 }
    );

    revealElements.forEach(el => revealObserver.observe(el));
}

// 4. Spotlight (brilho radial seguindo o cursor nos cards)
function bindSpotlight(root = document) {
    root.querySelectorAll('.spotlight-card').forEach(card => {
        if (card.dataset.spotlightBound) return;
        card.dataset.spotlightBound = 'true';
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
            card.style.setProperty('--my', `${e.clientY - rect.top}px`);
        });
    });
}
bindSpotlight();

// 5. Inclinação 3D leve nos cards de destaque (Hero e Quem Somos)
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
});

// 5b. Pausa/retoma o giro holográfico 3D no hover ou clique
const hologramScene = document.getElementById('zenite-hologram');
if (hologramScene) {
    hologramScene.addEventListener('mouseenter', () => hologramScene.classList.add('paused'));
    hologramScene.addEventListener('mouseleave', () => hologramScene.classList.remove('paused'));
    hologramScene.addEventListener('click', () => hologramScene.classList.toggle('paused'));
}

// =========================================================
// 6. BASE DE PROJETOS (FINALIZADOS E EM PRODUÇÃO)
// =========================================================
const PROJETOS_ZENITE = [
    {
        id: 'vendas-protecao-veicular',
        titulo: 'Página de vendas de proteção veicular',
        categoria: 'Páginas de Vendas',
        status: 'finalizado',
        destaqueHome: true,
        imagem: 'assets/img/projeto-lucas-protebem.png',
        descricao: 'Página de vendas criada para apresentar os benefícios de proteção veicular e facilitar o fechamento de contratos pelo WhatsApp.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: 'https://lucasvagn.github.io/pagina-de-vendas---Lucas-Protebem/'
    },
    {
        id: 'site-renovaclin',
        titulo: 'Site Renovaclin (Dra. Bruna)',
        categoria: 'Clínicas & Saúde',
        status: 'finalizado',
        destaqueHome: true,
        imagem: 'assets/img/projeto-bruna.png',
        descricao: 'Site institucional concluído e publicado para clínica médica e estética da Dra. Bruna, com foco em apresentação e contato.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: 'https://www.renovvaclin.com.br/'
    },
    {
        id: 'crm-zenite',
        titulo: 'CRM Zênite Soluções',
        categoria: 'Sistemas & CRM',
        status: 'finalizado',
        destaqueHome: true,
        imagem: 'assets/img/crm-zenite.png',
        descricao: 'Sistema web para registrar leads interessados, filtrar por dia, mês e ano, alternar modo dia/noite, exportar CSV para Excel e sincronizar na nuvem.',
        stack: ['HTML', 'CSS', 'JavaScript', 'Supabase'],
        url: ''
    },
    {
        id: 'crm-lucas-protebem',
        titulo: 'CRM Lucas Protebem',
        categoria: 'Sistemas & CRM',
        status: 'finalizado',
        destaqueHome: false,
        imagem: 'assets/img/crm-protebem.png',
        descricao: 'Ferramenta de acompanhamento comercial para gestão de contatos, cotações e retornos na operação de proteção veicular.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: ''
    },
    {
        id: 'landing-nutricionista-personal',
        titulo: 'Landing Page Nutricionista & Personal',
        categoria: 'Nutrição & Web App',
        status: 'finalizado',
        destaqueHome: false,
        imagem: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
        descricao: 'Página responsiva com Calculadora Interativa de IMC em JavaScript e layout voltado à captação de alunos e pacientes.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: 'https://lucasvagn.github.io/projeto-saude/'
    },
    {
        id: 'site-nutricionista-imc',
        titulo: 'Site para Nutricionista com Calculadora de IMC',
        categoria: 'Nutrição & Web App',
        status: 'finalizado',
        destaqueHome: false,
        imagem: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
        descricao: 'Aplicação e site voltados a acompanhamento nutricional com cálculo rápido de IMC e orientação de atendimento.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: 'https://lucasvagn.github.io/projeto-saude/'
    },
    {
        id: 'site-fernandinho',
        titulo: 'Site Fernandinho Estilizado',
        categoria: 'Música & Eventos',
        status: 'producao',
        destaqueHome: false,
        imagem: 'assets/img/projeto-fernandinho.png',
        descricao: 'Plataforma musical com agenda de shows, galeria de fotos, links de plataformas e solicitação de orçamento de show em desenvolvimento para parceria.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: ''
    }
];

function criarCardProjeto(projeto) {
    const eFinalizado = projeto.status === 'finalizado';
    const rotuloStatus = eFinalizado ? 'Finalizado' : 'Em produção';
    const classeStatus = eFinalizado ? 'finalizado' : 'producao';

    const acaoHtml = projeto.url
        ? `<a href="${projeto.url}" target="_blank" rel="noopener noreferrer" class="btn-link">
               Abrir projeto <i class="fa-solid fa-arrow-up-right-from-square"></i>
           </a>`
        : `<span class="btn-link muted-link">
               ${eFinalizado ? 'Uso interno / local' : 'Em revisão / ajustes'}
           </span>`;

    const tagsHtml = (projeto.stack || [])
        .map(tech => `<span>${tech}</span>`)
        .join('');

    return `
        <article class="portfolio-card spotlight-card">
            <div class="portfolio-img">
                <img src="${projeto.imagem}" alt="${projeto.titulo}" loading="lazy">
                <span class="tag-status ${classeStatus}">${rotuloStatus}</span>
            </div>
            <div class="portfolio-info">
                <span class="category">${projeto.categoria}</span>
                <h3>${projeto.titulo}</h3>
                <p>${projeto.descricao}</p>
                <div class="stack-tags">${tagsHtml}</div>
                ${acaoHtml}
            </div>
        </article>
    `;
}

// 7. Renderização na Home com abas (Destaques / Concluídos / Em Construção)
const containerPreview = document.getElementById('preview-projetos');
if (containerPreview) {
    const renderPreviewHome = (filtro = 'destaques') => {
        let lista = [];
        if (filtro === 'destaques') {
            lista = PROJETOS_ZENITE.filter(p => p.destaqueHome).slice(0, 3);
        } else {
            lista = PROJETOS_ZENITE.filter(p => p.status === filtro);
        }
        containerPreview.innerHTML = lista.map(criarCardProjeto).join('');
        bindSpotlight(containerPreview);
    };

    renderPreviewHome('destaques');

    document.querySelectorAll('[data-home-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('[data-home-filter]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderPreviewHome(btn.getAttribute('data-home-filter'));
        });
    });
}

// 8. Renderização e Filtros na Página de Projetos (projetos.html)
const gridProducao = document.getElementById('grid-producao');
const gridFinalizados = document.getElementById('grid-finalizados');

if (gridProducao && gridFinalizados) {
    let statusAtivo = 'todos';
    let categoriaAtiva = 'todas';

    const secaoProducao = document.getElementById('secao-producao');
    const secaoFinalizados = document.getElementById('secao-finalizados');
    const vazioProducao = document.getElementById('vazio-producao');
    const vazioFinalizados = document.getElementById('vazio-finalizados');

    const renderizarCatalogo = () => {
        const filtrados = PROJETOS_ZENITE.filter(projeto => {
            return categoriaAtiva === 'todas' || projeto.categoria === categoriaAtiva;
        });

        const emProducao = filtrados.filter(p => p.status === 'producao');
        const finalizados = filtrados.filter(p => p.status === 'finalizado');

        const mostrarProducao = statusAtivo === 'todos' || statusAtivo === 'producao';
        const mostrarFinalizados = statusAtivo === 'todos' || statusAtivo === 'finalizado';

        if (secaoProducao) secaoProducao.classList.toggle('hidden', !mostrarProducao);
        if (secaoFinalizados) secaoFinalizados.classList.toggle('hidden', !mostrarFinalizados);

        gridProducao.innerHTML = emProducao.map(criarCardProjeto).join('');
        if (vazioProducao) vazioProducao.classList.toggle('hidden', emProducao.length > 0);

        gridFinalizados.innerHTML = finalizados.map(criarCardProjeto).join('');
        if (vazioFinalizados) vazioFinalizados.classList.toggle('hidden', finalizados.length > 0);

        bindSpotlight(document);
    };

    document.querySelectorAll('#filtro-status .filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#filtro-status .filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            statusAtivo = btn.getAttribute('data-status');
            renderizarCatalogo();
        });
    });

    const selectCategoria = document.getElementById('filtro-categoria');
    if (selectCategoria) {
        selectCategoria.addEventListener('change', e => {
            categoriaAtiva = e.target.value;
            renderizarCatalogo();
        });
    }

    renderizarCatalogo();
}

// 9. Simulador de Projeto em 3 Passos conectado ao WhatsApp
const simTipoContainer = document.getElementById('sim-tipo');
const simExtrasContainer = document.getElementById('sim-extras');

if (simTipoContainer && simExtrasContainer) {
    let tipoSelecionado = 'Landing Page (Conversão)';
    const extrasSelecionados = new Set(['Integração WhatsApp']);

    const atualizarSimulador = () => {
        const resumoTipo = document.getElementById('resumo-tipo');
        const resumoExtras = document.getElementById('resumo-extras');
        const resumoPrazo = document.getElementById('resumo-prazo');
        const linkZap = document.getElementById('btn-whatsapp-simulador');
        if (!resumoTipo || !resumoExtras || !linkZap) return;

        const extrasTexto = extrasSelecionados.size ? [...extrasSelecionados].join(', ') : 'Sem extras';
        let prazo = 'Prazo estimado: 5 a 12 dias úteis';
        if (tipoSelecionado.includes('Landing Page')) {
            prazo = 'Prazo estimado: 3 a 7 dias úteis';
        } else if (tipoSelecionado.includes('CRM') || tipoSelecionado.includes('IA')) {
            prazo = 'Prazo estimado: 15 a 30 dias úteis';
        }

        resumoTipo.textContent = tipoSelecionado;
        resumoExtras.textContent = `Extras: ${extrasTexto}`;
        if (resumoPrazo) resumoPrazo.textContent = prazo;

        const mensagem = `Olá, Zênite! Montei um projeto no site: ${tipoSelecionado} | Extras: ${extrasTexto}. Gostaria de um orçamento.`;
        linkZap.href = `https://wa.me/${WHATSAPP_ZENITE}?text=${encodeURIComponent(mensagem)}`;
    };

    simTipoContainer.querySelectorAll('.sim-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            simTipoContainer.querySelectorAll('.sim-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            tipoSelecionado = chip.getAttribute('data-value') || tipoSelecionado;
            atualizarSimulador();
        });
    });

    simExtrasContainer.querySelectorAll('.sim-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const valor = chip.getAttribute('data-value');
            if (!valor) return;
            chip.classList.toggle('active');
            if (extrasSelecionados.has(valor)) {
                extrasSelecionados.delete(valor);
            } else {
                extrasSelecionados.add(valor);
            }
            atualizarSimulador();
        });
    });

    atualizarSimulador();
}