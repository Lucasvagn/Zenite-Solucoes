// =========================================================
// ZÊNITE SOLUÇÕES - NAVEGAÇÃO, CONTADORES E CATÁLOGO DE PROJETOS
// =========================================================

// 1. Menu Mobile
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

// 2. Contador de Estatísticas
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
    window.addEventListener('scroll', checkCountersVisibility);
    window.addEventListener('load', checkCountersVisibility);
}

// =========================================================
// 3. BASE DE PROJETOS (FINALIZADOS E EM PRODUÇÃO)
// Edite os links e status ("finalizado" | "producao") aqui.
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
        id: 'landing-nutricionista-personal',
        titulo: 'Landing Page Nutricionista & Personal',
        categoria: 'Nutrição & Web App',
        status: 'finalizado',
        destaqueHome: true,
        imagem: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80',
        descricao: 'Página responsiva com Calculadora Interativa de IMC em JavaScript e layout voltado à captação de alunos e pacientes.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: 'https://lucasvagn.github.io/projeto-saude/'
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
        id: 'site-renovaclin',
        titulo: 'Site Renovaclin (Dra. Bruna)',
        categoria: 'Clínicas & Saúde',
        status: 'producao',
        destaqueHome: false,
        imagem: 'assets/img/projeto-bruna.png',
        descricao: 'Site institucional para clínica médica e estética, em fase de revisão e ajustes finais com a equipe da Dra. Bruna para publicação e parceria de divulgação.',
        stack: ['HTML', 'CSS', 'JavaScript'],
        url: ''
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
        <article class="portfolio-card">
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

// Renderização na Home (prévia com 3 projetos)
const containerPreview = document.getElementById('preview-projetos');
if (containerPreview) {
    const destaques = PROJETOS_ZENITE.filter(p => p.destaqueHome).slice(0, 3);
    containerPreview.innerHTML = destaques.map(criarCardProjeto).join('');
}

// Renderização e Filtros na Página de Projetos (projetos.html)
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
            const matchCategoria = categoriaAtiva === 'todas' || projeto.categoria === categoriaAtiva;
            return matchCategoria;
        });

        const emProducao = filtrados.filter(p => p.status === 'producao');
        const finalizados = filtrados.filter(p => p.status === 'finalizado');

        const mostrarProducao = statusAtivo === 'todos' || statusAtivo === 'producao';
        const mostrarFinalizados = statusAtivo === 'todos' || statusAtivo === 'finalizado';

        if (secaoProducao) secaoProducao.classList.toggle('hidden', !mostrarProducao);
        if (secaoFinalizados) secaoFinalizados.classList.toggle('hidden', !mostrarFinalizados);

        gridProducao.innerHTML = emProducao.map(criarCardProjeto).join('');
        vazioProducao.classList.toggle('hidden', emProducao.length > 0);

        gridFinalizados.innerHTML = finalizados.map(criarCardProjeto).join('');
        vazioFinalizados.classList.toggle('hidden', finalizados.length > 0);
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