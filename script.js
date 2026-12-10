/* STUDIO VÉRTICE | SALÃO BETH — SCRIPT PRINCIPAL */
document.addEventListener('DOMContentLoaded', function() {
    const WHATSAPP_NUM = '5511941160739';
    const HERO_SLIDES = ["https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/hero_salon_interior_1796894042458.jpg","https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_color_balayage_1796894043157.jpg","https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_hair_cut_1796894044038.jpg","https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_makeup_glam_1796894044248.jpg"];
    const SERVICES_DATA = [
  {
    "id": "cortes",
    "meta": "01. 45 a 60 min",
    "title": "Cortes de Cabelo",
    "desc": "Diagnóstico capilar e visagismo para harmonizar movimento, volume e praticidade no dia a dia. Inclui higienização relaxante, corte de precisão e finalização modelada.",
    "price": "A partir de R$ 80,00",
    "img": "https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_hair_cut_1796894044038.jpg"
  },
  {
    "id": "coloracao",
    "meta": "02. 2h a 3h",
    "title": "Coloração & Luzes",
    "desc": "Técnicas luminosas sob medida — balayage, morena iluminada, loiro perolado e cobertura uniforme — sempre com proteção de fibra para manter o brilho espelhado e a saúde dos fios.",
    "price": "A partir de R$ 180,00",
    "img": "https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_color_balayage_1796894043157.jpg"
  },
  {
    "id": "maquiagem",
    "meta": "03. 1h15",
    "title": "Maquiagem Social & Editorial",
    "desc": "Produção completa com preparação de pele hidratante, técnicas de longa duração à prova de lágrimas e fotografia em alta definição, respeitando a identidade de cada rosto.",
    "price": "A partir de R$ 160,00",
    "img": "https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_makeup_glam_1796894044248.jpg"
  },
  {
    "id": "tratamentos",
    "meta": "04. 1h a 1h30",
    "title": "Tratamentos Capilares",
    "desc": "Rituais intensivos de recuperação da fibra capilar para devolver elasticidade, maciez e alinhamento aos fios expostos a químicas ou ferramentas térmicas.",
    "price": "A partir de R$ 120,00",
    "img": "https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/about_salon_space_1796894044136.jpg"
  },
  {
    "id": "manicure",
    "meta": "05. 45 a 60 min",
    "title": "Manicure & Pedicure",
    "desc": "Cuidado completo com cutilagem delicada, hidratação profunda e esmaltação clássica ou em gel de longa duração em ambiente higienizado com esterilização rigorosa.",
    "price": "A partir de R$ 35,00",
    "img": "https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/service_manicure_nails_1796894043517.jpg"
  },
  {
    "id": "sobrancelha",
    "meta": "06. 40 min",
    "title": "Design de Sobrancelha",
    "desc": "Mapeamento facial milimétrico para valorizar o olhar com naturalidade, alinhamento dos fios e opção de finalização com henna ou tintura suave.",
    "price": "A partir de R$ 150,00",
    "img": "https://ais-dev-tncdwyunf7l67oevnhb6yt-555263437747.us-west1.run.app/src/assets/images/about_salon_space_1796894044136.jpg"
  }
];

    // Vídeo animado em Canvas no fundo do Hero
    const canvas = document.getElementById('heroVideoCanvas');
    if (canvas && canvas.getContext) {
        const ctx = canvas.getContext('2d');
        const imgs = HERO_SLIDES.map(src => { const i = new Image(); i.src = src; return i; });
        const resize = () => {
            canvas.width = canvas.offsetWidth || window.innerWidth;
            canvas.height = canvas.offsetHeight || window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);
        let start = performance.now();
        const drawFrame = (now) => {
            const elapsed = now - start;
            const idx = Math.floor(elapsed / 5200) % imgs.length;
            const nextIdx = (idx + 1) % imgs.length;
            const prog = (elapsed / 5200) - Math.floor(elapsed / 5200);
            const cw = canvas.width, ch = canvas.height;
            ctx.clearRect(0, 0, cw, ch);
            const drawCover = (img, alpha, zoom) => {
                if (!img.complete || !img.naturalWidth) return;
                const r = img.naturalWidth / img.naturalHeight;
                const cr = cw / ch;
                const bw = cr > r ? cw : ch * r;
                const bh = cr > r ? cw / r : ch;
                const dw = bw * zoom, dh = bh * zoom;
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
                ctx.restore();
            };
            drawCover(imgs[idx], 1, 1.03 + prog * 0.08);
            if (prog > 0.72) drawCover(imgs[nextIdx], (prog - 0.72) / 0.28, 1.02);
            requestAnimationFrame(drawFrame);
        };
        requestAnimationFrame(drawFrame);
    }

    // Menu mobile
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            const open = navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }

    // Progresso e voltar ao topo
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
        const y = window.pageYOffset;
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (scrollProgress && h > 0) scrollProgress.style.width = Math.min(100, (y / h) * 100) + '%';
        if (backToTop) backToTop.classList.toggle('visible', y > 400);
    }, { passive: true });
    if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Rolagem suave aparecendo aos poucos
    const revealEls = document.querySelectorAll('.servico-card, .reel-card, .produto-card, .beneficio-card, .faq-item');
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver((entries, o) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.style.opacity = '1';
                    e.target.style.transform = 'translateY(0)';
                    o.unobserve(e.target);
                }
            });
        }, { threshold: 0.08 });
        revealEls.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
            obs.observe(el);
        });
    }

    // Modal animado ao clicar no serviço
    const servicoModal = document.getElementById('servicoModal');
    const servicoModalClose = document.getElementById('servicoModalClose');
    document.querySelectorAll('.servico-card').forEach(card => {
        card.addEventListener('click', () => {
            const s = SERVICES_DATA.find(item => item.id === card.dataset.serviceId);
            if (!s || !servicoModal) return;
            document.getElementById('servicoModalImg').src = s.img;
            document.getElementById('servicoModalMeta').textContent = s.meta;
            document.getElementById('servicoModalTitulo').textContent = s.title;
            document.getElementById('servicoModalDesc').textContent = s.desc;
            document.getElementById('servicoModalPreco').textContent = s.price;
            document.getElementById('servicoModalWa').href = 'https://wa.me/' + WHATSAPP_NUM + '?text=' + encodeURIComponent('Olá! Gostaria de agendar ' + s.title + ' no Salão Beth.');
            servicoModal.classList.add('active');
            servicoModal.setAttribute('aria-hidden', 'false');
        });
    });
    if (servicoModalClose && servicoModal) {
        servicoModalClose.addEventListener('click', () => servicoModal.classList.remove('active'));
        servicoModal.addEventListener('click', e => { if (e.target === servicoModal) servicoModal.classList.remove('active'); });
    }

    // FAQ
    document.querySelectorAll('.faq-question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const active = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!active) item.classList.add('active');
        });
    });

    // Mapa
    const mapa = document.querySelector('.mapa-placeholder');
    if (mapa) {
        mapa.addEventListener('click', () => {
            window.open('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Rua Ruth Franco Rocha, 250, Vila Batista, Bragança Paulista - SP, 12908-730'), '_blank', 'noopener');
        });
    }

    // Busca & Filtro da Loja
    const busca = document.getElementById('lojaBusca');
    const limpar = document.getElementById('buscaLimpar');
    const contador = document.getElementById('lojaContador');
    const vazio = document.getElementById('lojaVazio');
    let catAtiva = 'todos';
    const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const filtrar = () => {
        const termo = norm(busca ? busca.value.trim() : '');
        if (limpar) limpar.hidden = !termo;
        let visiveis = 0;
        const cards = document.querySelectorAll('.produto-card');
        document.querySelectorAll('.produtos-titulo').forEach(h => {
            h.hidden = !(catAtiva === 'todos' && !termo);
        });
        cards.forEach(c => {
            const txt = norm(c.textContent || '');
            const ok = (catAtiva === 'todos' || c.dataset.categoria === catAtiva) && (!termo || txt.includes(termo));
            c.hidden = !ok;
            if (ok) visiveis++;
        });
        if (vazio) vazio.hidden = visiveis > 0;
        if (contador) contador.textContent = 'Mostrando ' + visiveis + ' de ' + cards.length + ' produtos';
    };
    document.querySelectorAll('.filtro-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            catAtiva = btn.dataset.filtro || 'todos';
            document.querySelectorAll('.filtro-btn').forEach(b => b.classList.toggle('active', b === btn));
            filtrar();
        });
    });
    if (busca) busca.addEventListener('input', filtrar);
    if (limpar && busca) limpar.addEventListener('click', () => { busca.value = ''; filtrar(); });

    // Carrinho & Modal de Produto
    let carrinho = {};
    try { carrinho = JSON.parse(localStorage.getItem('salaoBethCarrinho2') || '{}'); } catch (e) {}
    const cartPanel = document.getElementById('cartPanel');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.getElementById('cartCount');
    const cartTotal = document.getElementById('cartTotal');
    const toast = document.getElementById('toast');
    const toastTexto = document.getElementById('toastTexto');
    let toastTimer = null;
    const mostrarToast = (nome) => {
        if (!toast || !toastTexto) return;
        toastTexto.textContent = nome + ' adicionado!';
        toast.classList.add('visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('visible'), 3000);
    };
    const salvar = () => { try { localStorage.setItem('salaoBethCarrinho2', JSON.stringify(carrinho)); } catch (e) {} };
    const renderCart = () => {
        const ids = Object.keys(carrinho);
        let qty = 0, total = 0;
        cartItems.innerHTML = ids.length ? '' : '<p>Sua sacola está vazia.</p>';
        ids.forEach(id => {
            const item = carrinho[id];
            qty += item.qtd;
            if (item.preco) total += item.preco * item.qtd;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = '<div><strong>' + item.nome + '</strong><br><small>' + item.qtd + 'x</small></div><button type="button" data-del="' + id + '">✕</button>';
            cartItems.appendChild(div);
        });
        if (cartCount) cartCount.textContent = String(qty);
        if (cartTotal) cartTotal.textContent = total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    };
    document.querySelectorAll('.btn-carrinho').forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.produto-card');
            const nome = card.querySelector('h3').textContent.trim();
            const precoTxt = card.querySelector('.preco').textContent;
            const n = parseFloat(precoTxt.replace(/[^\d,]/g, '').replace(',', '.'));
            const id = 'p-' + idx;
            carrinho[id] = carrinho[id] ? { ...carrinho[id], qtd: carrinho[id].qtd + 1 } : { nome, preco: isNaN(n) ? null : n, qtd: 1 };
            salvar(); renderCart(); mostrarToast(nome);
        });
    });
    if (cartItems) cartItems.addEventListener('click', e => {
        const id = e.target.dataset.del;
        if (id && carrinho[id]) { delete carrinho[id]; salvar(); renderCart(); }
    });
    const abrirCart = () => { cartPanel.classList.add('active'); cartOverlay.classList.add('active'); };
    const fecharCart = () => { cartPanel.classList.remove('active'); cartOverlay.classList.remove('active'); };
    document.getElementById('cartBtn')?.addEventListener('click', abrirCart);
    document.getElementById('toastVerCarrinho')?.addEventListener('click', abrirCart);
    document.getElementById('cartClose')?.addEventListener('click', fecharCart);
    cartOverlay?.addEventListener('click', fecharCart);
    document.getElementById('cartClear')?.addEventListener('click', () => { carrinho = {}; salvar(); renderCart(); });
    document.getElementById('cartCheckout')?.addEventListener('click', () => {
        const ids = Object.keys(carrinho);
        if (!ids.length) return;
        const msg = 'Olá! Gostaria de pedir no Salão Beth:\n\n' + ids.map(id => carrinho[id].qtd + 'x ' + carrinho[id].nome).join('\n');
        window.open('https://wa.me/' + WHATSAPP_NUM + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
    renderCart();
});
