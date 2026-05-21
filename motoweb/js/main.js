/* ====================================================
   PyW MOTOREPUESTOS — main.js
   FULL PREMIUM LOGIC — Carrito, Slider, Partículas,
   Cursor, Reveal, Stats, Tema, Newsletter, Categorías
   ==================================================== */

'use strict';

/* ══════════════════════════════════════════════════
   CLASE PRODUCTO
══════════════════════════════════════════════════ */
class Producto {
    constructor(id, nombre, precio, categoria, imagen) {
        this.id        = id;
        this.nombre    = nombre;
        this.precio    = parseFloat(precio);
        this.categoria = categoria;
        this.imagen    = imagen;
    }
}

/* ══════════════════════════════════════════════════
   CLASE CARRITO
══════════════════════════════════════════════════ */
class Carrito {
    constructor() {
        this.items = this._cargarDesdeStorage();
    }

    // ── Persistencia ──────────────────────────────
    _cargarDesdeStorage() {
        try {
            const data = localStorage.getItem('pyw_carrito');
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    _guardarEnStorage() {
        try {
            localStorage.setItem('pyw_carrito', JSON.stringify(this.items));
        } catch { /* storage full */ }
    }

    // ── Operaciones ───────────────────────────────
    agregarProducto(producto) {
        const existe = this.items.find(i => i.id === producto.id);
        if (existe) {
            existe.cantidad = (existe.cantidad || 1) + 1;
        } else {
            this.items.push({ ...producto, cantidad: 1 });
        }
        this._guardarEnStorage();
        this.notificarUI();
        mostrarToast(`<i class="fas fa-check-circle"></i> <span>${producto.nombre} agregado al carrito</span>`);
        animarBadge();
    }

    eliminarProducto(id) {
        this.items = this.items.filter(i => i.id !== id);
        this._guardarEnStorage();
        this.notificarUI();
    }

    cambiarCantidad(id, delta) {
        const item = this.items.find(i => i.id === id);
        if (!item) return;
        item.cantidad = Math.max(1, (item.cantidad || 1) + delta);
        this._guardarEnStorage();
        this.notificarUI();
    }

    vaciar() {
        this.items = [];
        this._guardarEnStorage();
        this.notificarUI();
    }

    totalItems() {
        return this.items.reduce((acc, i) => acc + (i.cantidad || 1), 0);
    }

    totalPrecio() {
        return this.items.reduce((acc, i) => acc + (i.precio * (i.cantidad || 1)), 0);
    }

    // ── UI Sync ───────────────────────────────────
    notificarUI() {
        const badge = document.getElementById('cart-count');
        if (badge) {
            const total = this.totalItems();
            badge.textContent = total;
            badge.style.display = total > 0 ? 'flex' : 'flex';
            badge.classList.remove('pop');
            void badge.offsetWidth; // reflow
            badge.classList.add('pop');
        }
    }
}

/* ══════════════════════════════════════════════════
   CATÁLOGO DE PRODUCTOS (usando los assets reales)
══════════════════════════════════════════════════ */
const PRODUCTOS_CATALOGO = [
    new Producto('p01', 'Amortiguadores Reforzados',   850.00, 'suspension',  'assets/amoritguadores.png'),
    new Producto('p02', 'Balancín de Motor',           320.00, 'motor',       'assets/balancin.png'),
    new Producto('p03', 'Banda de Freno',              180.00, 'frenos',      'assets/bandafreno.png'),
    new Producto('p04', 'Bobina de Encendido',         450.00, 'electrico',   'assets/bobina.png'),
    new Producto('p05', 'Bombillos LED H4',            220.00, 'electrico',   'assets/bombillos.png'),
    new Producto('p06', 'Cables de Bujía',             150.00, 'electrico',   'assets/cables.png'),
    new Producto('p07', 'Cadena Reforzada 428H',       550.00, 'transmision', 'assets/cadena.png'),
    new Producto('p08', 'Campanas de Embrague',        380.00, 'motor',       'assets/campanas.png'),
    new Producto('p09', 'Carburador 28mm',             720.00, 'motor',       'assets/carburador.png'),
    new Producto('p10', 'Caucho de Suspensión',        120.00, 'suspension',  'assets/caucho.png'),
    new Producto('p11', 'CDI Digital Racing',          680.00, 'electrico',   'assets/CDI.png'),
    new Producto('p12', 'Kit Clutch Completo',         950.00, 'motor',       'assets/clutch.png'),
    new Producto('p13', 'Cuñas Direccionales',         290.00, 'suspension',  'assets/cunasdireccionales.png'),
    new Producto('p14', 'Discos de Freno Ventilados',  480.00, 'frenos',      'assets/discosfrenos.png'),
    new Producto('p15', 'Eje Trasero Reforzado',       560.00, 'transmision', 'assets/eje.png'),
    new Producto('p16', 'Filtro de Aire Deportivo',    210.00, 'motor',       'assets/filtro.png'),
    new Producto('p17', 'Kit de Mantenimiento',        890.00, 'motor',       'assets/kits.png'),
    new Producto('p18', 'Motor de Arranque',           750.00, 'electrico',   'assets/motoresarranque.png'),
    new Producto('p19', 'Pastillas de Freno Premium',  260.00, 'frenos',      'assets/pastillasfrenos.png'),
    new Producto('p20', 'Pito / Bocina 12V',           95.00,  'electrico',   'assets/pitos.png'),
    new Producto('p21', 'Plato de Bobina Magnético',   420.00, 'electrico',   'assets/platobobina.png'),
    new Producto('p22', 'Regulador de Voltaje',        310.00, 'electrico',   'assets/reguladorvoltaje.png'),
    new Producto('p23', 'Relay de Arranque',           140.00, 'electrico',   'assets/relay.png'),
    new Producto('p24', 'Retén de Aceite',             85.00,  'motor',       'assets/reten.png'),
    new Producto('p25', 'Rodamiento Rueda Delantera',  175.00, 'suspension',  'assets/rodamiento.png'),
    new Producto('p26', 'Switch de Encendido',         195.00, 'electrico',   'assets/switchignicion.png'),
    new Producto('p27', 'Tensores de Cadena',          130.00, 'transmision', 'assets/tensores.png'),
];

/* Productos en oferta (usados en la sección #ofertas-grid) */
const PRODUCTOS_OFERTAS = [
    new Producto('of1', 'Kit de Mantenimiento',        699.00, 'motor',       'assets/kits.png'),
    new Producto('of2', 'CDI Digital Racing',          549.00, 'electrico',   'assets/CDI.png'),
    new Producto('of3', 'Cadena Reforzada 428H',       399.00, 'transmision', 'assets/cadena.png'),
    new Producto('of4', 'Discos de Freno Ventilados',  349.00, 'frenos',      'assets/discosfrenos.png'),
];

/* Productos para el slider de "Novedades" */
const PRODUCTOS_SLIDER = [
    PRODUCTOS_CATALOGO[11], // clutch
    PRODUCTOS_CATALOGO[8],  // carburador
    PRODUCTOS_CATALOGO[3],  // bobina
    PRODUCTOS_CATALOGO[14], // eje
    PRODUCTOS_CATALOGO[16], // kits
    PRODUCTOS_CATALOGO[0],  // amortiguadores
    PRODUCTOS_CATALOGO[6],  // cadena
    PRODUCTOS_CATALOGO[17], // motor arranque
];

/* ══════════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════════ */
let toastTimeout;
function mostrarToast(html) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    const msg = document.getElementById('toast-msg');
    if (msg) msg.innerHTML = html;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ══════════════════════════════════════════════════
   ANIMACIÓN BADGE
══════════════════════════════════════════════════ */
function animarBadge() {
    const badge = document.getElementById('cart-count');
    if (!badge) return;
    badge.classList.remove('pop');
    void badge.offsetWidth;
    badge.classList.add('pop');
}

/* ══════════════════════════════════════════════════
   CURSOR PERSONALIZADO
══════════════════════════════════════════════════ */
function initCursor() {
    const dot     = document.querySelector('.cursor-dot');
    const outline = document.querySelector('.cursor-outline');
    if (!dot || !outline) return;

    let mx = 0, my = 0;
    let ox = 0, oy = 0;

    document.addEventListener('mousemove', e => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = mx + 'px';
        dot.style.top  = my + 'px';
    });

    // Outline con lag suave
    (function animateOutline() {
        ox += (mx - ox) * 0.12;
        oy += (my - oy) * 0.12;
        outline.style.left = ox + 'px';
        outline.style.top  = oy + 'px';
        requestAnimationFrame(animateOutline);
    })();

    // Hover effect sobre elementos interactivos
    const hoverTargets = 'a, button, .cat-card, .card-producto, .slider-btn, .feature-card, .btn-primary, .btn-ghost, .magnetic';
    document.querySelectorAll(hoverTargets).forEach(el => {
        el.addEventListener('mouseenter', () => outline.classList.add('hovered'));
        el.addEventListener('mouseleave', () => outline.classList.remove('hovered'));
    });

    // También usando delegación para elementos dinámicos
    document.addEventListener('mouseover', e => {
        if (e.target.closest('a, button, .cat-card, .card-producto, .slider-btn, .feature-card, .magnetic')) {
            outline.classList.add('hovered');
        } else {
            outline.classList.remove('hovered');
        }
    });
}

/* ══════════════════════════════════════════════════
   PARTÍCULAS CANVAS
══════════════════════════════════════════════════ */
function initParticulas() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const ACCENT = '#00e5d1';
    const PRIMARY = '#009688';
    let W, H, particles;

    function resize() {
        W = canvas.width  = window.innerWidth;
        H = canvas.height = window.innerHeight;
    }

    function crearParticulas(n = 70) {
        particles = Array.from({ length: n }, () => ({
            x:  Math.random() * W,
            y:  Math.random() * H,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            r:  Math.random() * 2 + 0.5,
            a:  Math.random(),
        }));
    }

    function dibujar() {
        ctx.clearRect(0, 0, W, H);

        // Conexiones
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const d  = Math.sqrt(dx * dx + dy * dy);
                if (d < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0,229,209,${0.12 * (1 - d / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        // Puntos
        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = W;
            if (p.x > W) p.x = 0;
            if (p.y < 0) p.y = H;
            if (p.y > H) p.y = 0;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = Math.random() > 0.5 ? ACCENT : PRIMARY;
            ctx.globalAlpha = p.a * 0.7;
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        requestAnimationFrame(dibujar);
    }

    resize();
    crearParticulas();
    dibujar();
    window.addEventListener('resize', () => { resize(); crearParticulas(); });
}

/* ══════════════════════════════════════════════════
   NAVBAR — Scroll & Progreso
══════════════════════════════════════════════════ */
function initNavbar() {
    const navbar   = document.getElementById('navbar');
    const progress = navbar ? navbar.querySelector('.nav-progress') : null;
    const scrollTop = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // Scrolled class
        if (navbar) navbar.classList.toggle('scrolled', scrollY > 60);

        // Barra de progreso
        if (progress) {
            const maxScroll = document.body.scrollHeight - window.innerHeight;
            progress.style.width = ((scrollY / maxScroll) * 100) + '%';
        }

        // Scroll-to-top button
        if (scrollTop) scrollTop.classList.toggle('visible', scrollY > 400);
    }, { passive: true });

    // Botón scroll top
    if (scrollTop) {
        scrollTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
}

/* ══════════════════════════════════════════════════
   TEMA CLARO / OSCURO
══════════════════════════════════════════════════ */
function initTema() {
    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    // Leer preferencia guardada o del sistema
    const savedTheme = localStorage.getItem('pyw_theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.body.setAttribute('data-theme', initTheme);
    _actualizarIconoTema(themeBtn, initTheme);

    themeBtn.addEventListener('click', () => {
        const actual = document.body.getAttribute('data-theme');
        const nuevo  = actual === 'dark' ? 'light' : 'dark';
        document.body.setAttribute('data-theme', nuevo);
        localStorage.setItem('pyw_theme', nuevo);
        _actualizarIconoTema(themeBtn, nuevo);
    });
}

function _actualizarIconoTema(btn, theme) {
    btn.innerHTML = theme === 'dark'
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    btn.title = theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';
}

/* ══════════════════════════════════════════════════
   REVEAL EN SCROLL (IntersectionObserver)
══════════════════════════════════════════════════ */
function initReveal() {
    const opciones = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, opciones);

    document.querySelectorAll('.reveal, .reveal-stagger').forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════
   CONTADOR ANIMADO DE STATS
══════════════════════════════════════════════════ */
function initStatsCounter() {
    const statNums = document.querySelectorAll('.stat-num[data-target]');
    if (!statNums.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el     = entry.target;
            const target = parseInt(el.dataset.target, 10);
            const dur    = 1800;
            const start  = performance.now();

            function step(now) {
                const elapsed  = now - start;
                const progress = Math.min(elapsed / dur, 1);
                // easeOutExpo
                const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                el.textContent = Math.floor(ease * target);
                if (progress < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
            observer.unobserve(el);
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => observer.observe(el));
}

/* ══════════════════════════════════════════════════
   EFECTO MAGNÉTICO EN BOTONES
══════════════════════════════════════════════════ */
function initMagnetic() {
    document.querySelectorAll('.magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const cx   = rect.left + rect.width / 2;
            const cy   = rect.top  + rect.height / 2;
            const dx   = (e.clientX - cx) * 0.35;
            const dy   = (e.clientY - cy) * 0.35;
            btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

/* ══════════════════════════════════════════════════
   PARALLAX BANNER
══════════════════════════════════════════════════ */
function initParallax() {
    const bg = document.querySelector('.parallax-bg');
    if (!bg) return;
    window.addEventListener('scroll', () => {
        const banner = document.querySelector('.parallax-banner');
        if (!banner) return;
        const rect   = banner.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - window.innerHeight / 2;
        bg.style.transform = `translateY(${center * 0.3}px)`;
    }, { passive: true });
}

/* ══════════════════════════════════════════════════
   CATEGORÍAS — click para filtrar catálogo
══════════════════════════════════════════════════ */
function initCategorias() {
    document.querySelectorAll('.cat-card').forEach(card => {
        card.addEventListener('click', () => {
            const cat = card.dataset.cat;
            if (cat) {
                window.location.href = `catalogo.html?categoria=${cat}`;
            }
        });
    });
}

/* ══════════════════════════════════════════════════
   SECCIÓN OFERTAS GRID
══════════════════════════════════════════════════ */
function renderOfertasGrid() {
    const grid = document.getElementById('ofertas-grid');
    if (!grid) return;

    grid.innerHTML = PRODUCTOS_OFERTAS.map((prod, i) => `
        <div class="card-producto reveal" style="--delay:${i * 0.1}s">
            <div class="card-badge-oferta">OFERTA</div>
            <div class="card-img-wrap">
                <img src="${prod.imagen}" alt="${prod.nombre}" class="card-img" loading="lazy"
                     onerror="this.src='assets/pyw.png'">
                <div class="card-img-glow"></div>
            </div>
            <div class="card-body">
                <span class="card-cat">${prod.categoria}</span>
                <h4 class="card-nombre">${prod.nombre}</h4>
                <div class="card-precio-row">
                    <span class="card-precio">C$ ${prod.precio.toFixed(2)}</span>
                </div>
                <button
                    class="btn-primary w-100 magnetic"
                    onclick="window.miCarrito.agregarProducto(new Producto('${prod.id}','${prod.nombre.replace(/'/g,"\\'")}',${prod.precio},'${prod.categoria}','${prod.imagen}'))"
                    aria-label="Agregar ${prod.nombre} al carrito">
                    <span>Agregar al carrito</span>
                    <i class="fas fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `).join('');

    // Re-observar los nuevos elementos para reveal
    document.querySelectorAll('.card-producto.reveal').forEach(el => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target); }
            });
        }, { threshold: 0.1 });
        observer.observe(el);
    });

    initMagnetic();
}

/* ══════════════════════════════════════════════════
   SLIDER DE PRODUCTOS DESTACADOS
══════════════════════════════════════════════════ */
function initSlider() {
    const slider    = document.getElementById('products-slider');
    const dotsWrap  = document.getElementById('slider-dots');
    const btnPrev   = document.querySelector('.slider-prev');
    const btnNext   = document.querySelector('.slider-next');
    if (!slider) return;

    const VISIBLE   = _getVisibleSlides();
    let currentIdx  = 0;
    let autoPlay;

    function _getVisibleSlides() {
        if (window.innerWidth < 600)  return 1;
        if (window.innerWidth < 960)  return 2;
        if (window.innerWidth < 1280) return 3;
        return 4;
    }

    function _maxIdx() {
        return Math.max(0, PRODUCTOS_SLIDER.length - _getVisibleSlides());
    }

    // Render slides
    slider.innerHTML = PRODUCTOS_SLIDER.map(prod => `
        <div class="slider-card">
            <div class="slider-card-img-wrap">
                <img src="${prod.imagen}" alt="${prod.nombre}" loading="lazy"
                     onerror="this.src='assets/pyw.png'">
                <div class="slider-card-overlay"></div>
            </div>
            <div class="slider-card-body">
                <span class="slider-card-cat">${prod.categoria}</span>
                <h4>${prod.nombre}</h4>
                <p class="slider-card-precio">C$ ${prod.precio.toFixed(2)}</p>
                <button class="btn-primary magnetic"
                    onclick="window.miCarrito.agregarProducto(new Producto('${prod.id}','${prod.nombre.replace(/'/g,"\\'")}',${prod.precio},'${prod.categoria}','${prod.imagen}'))">
                    <span>Agregar</span>
                    <i class="fas fa-cart-plus"></i>
                </button>
            </div>
        </div>
    `).join('');

    // Dots
    if (dotsWrap) {
        dotsWrap.innerHTML = PRODUCTOS_SLIDER.map((_, i) =>
            `<button class="slider-dot${i === 0 ? ' active' : ''}" data-idx="${i}" aria-label="Slide ${i+1}"></button>`
        ).join('');

        dotsWrap.querySelectorAll('.slider-dot').forEach(dot => {
            dot.addEventListener('click', () => goTo(parseInt(dot.dataset.idx)));
        });
    }

    function goTo(idx) {
        const max = _maxIdx();
        currentIdx = Math.max(0, Math.min(idx, max));
        const cardW = slider.querySelector('.slider-card')?.offsetWidth || 0;
        const gap   = 24;
        slider.style.transform = `translateX(-${currentIdx * (cardW + gap)}px)`;

        dotsWrap?.querySelectorAll('.slider-dot').forEach((d, i) =>
            d.classList.toggle('active', i === currentIdx)
        );
    }

    btnPrev?.addEventListener('click', () => { goTo(currentIdx - 1); resetAutoPlay(); });
    btnNext?.addEventListener('click', () => { goTo(currentIdx + 1); resetAutoPlay(); });

    // Swipe táctil
    let touchStartX = 0;
    slider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 50) { goTo(currentIdx + (dx < 0 ? 1 : -1)); resetAutoPlay(); }
    }, { passive: true });

    // AutoPlay
    function startAutoPlay() {
        autoPlay = setInterval(() => {
            goTo(currentIdx >= _maxIdx() ? 0 : currentIdx + 1);
        }, 4000);
    }
    function resetAutoPlay() {
        clearInterval(autoPlay);
        startAutoPlay();
    }

    startAutoPlay();
    window.addEventListener('resize', () => goTo(0), { passive: true });

    initMagnetic();
}

/* ══════════════════════════════════════════════════
   NEWSLETTER
══════════════════════════════════════════════════ */
function initNewsletter() {
    const btn   = document.getElementById('nl-btn');
    const input = document.getElementById('nl-input');
    if (!btn || !input) return;

    btn.addEventListener('click', () => {
        const email = input.value.trim();
        const re    = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!re.test(email)) {
            input.style.borderColor = '#ff5252';
            input.focus();
            mostrarToast('<i class="fas fa-exclamation-circle"></i> <span>Ingresa un correo válido</span>');
            setTimeout(() => { input.style.borderColor = ''; }, 2000);
            return;
        }

        btn.innerHTML = '<i class="fas fa-check"></i> <span>¡Suscrito!</span>';
        btn.disabled  = true;
        input.value   = '';
        mostrarToast('<i class="fas fa-envelope"></i> <span>¡Gracias por suscribirte a PyW!</span>');

        setTimeout(() => {
            btn.innerHTML = '<span>Suscribirse</span><i class="fas fa-paper-plane"></i>';
            btn.disabled  = false;
        }, 5000);
    });

    input.addEventListener('keydown', e => {
        if (e.key === 'Enter') btn.click();
    });
}

/* ══════════════════════════════════════════════════
   COUNTDOWN FLASH SALE (si existe en el DOM)
══════════════════════════════════════════════════ */
function initCountdown() {
    const countdownEl = document.querySelector('.countdown-bar');
    if (!countdownEl) return;

    // Flash sale termina en 24h desde ahora (o se puede fijar una fecha)
    const endTime = new Date();
    endTime.setHours(endTime.getHours() + 23, endTime.getMinutes() + 59, endTime.getSeconds() + 59);

    function actualizarContador() {
        const ahora = new Date();
        const diff  = endTime - ahora;
        if (diff <= 0) { countdownEl.style.display = 'none'; return; }

        const h  = String(Math.floor(diff / 3_600_000)).padStart(2, '0');
        const m  = String(Math.floor((diff % 3_600_000) / 60_000)).padStart(2, '0');
        const s  = String(Math.floor((diff % 60_000) / 1000)).padStart(2, '0');

        const selectors = ['.cd-hours', '.cd-minutes', '.cd-seconds'];
        const values    = [h, m, s];
        selectors.forEach((sel, i) => {
            const el = countdownEl.querySelector(sel);
            if (el) el.textContent = values[i];
        });
    }

    actualizarContador();
    setInterval(actualizarContador, 1000);
}

/* ══════════════════════════════════════════════════
   HÉROE — Partícula de teclado / typing effect
   (solo si existe .hero-subtitle con data-full)
══════════════════════════════════════════════════ */
function initHeroTyping() {
    const el = document.querySelector('.hero-subtitle[data-full]');
    if (!el) return;
    const text = el.dataset.full;
    el.textContent = '';
    let i = 0;
    const tipo = setInterval(() => {
        el.textContent += text[i++];
        if (i >= text.length) clearInterval(tipo);
    }, 35);
}

/* ══════════════════════════════════════════════════
   HERO VIDEO — fallback si no carga
══════════════════════════════════════════════════ */
function initHeroVideo() {
    const video = document.querySelector('.hero-video');
    if (!video) return;
    video.addEventListener('error', () => {
        video.style.display = 'none';
        const hero = document.querySelector('.hero');
        if (hero) hero.style.background = 'linear-gradient(135deg, var(--bg-color), var(--surface-color))';
    });
}

/* ══════════════════════════════════════════════════
   LAZY LOAD IMÁGENES ADICIONAL
══════════════════════════════════════════════════ */
function initLazyImages() {
    if ('loading' in HTMLImageElement.prototype) return; // native support
    const imgObs = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const img = e.target;
                if (img.dataset.src) img.src = img.dataset.src;
                imgObs.unobserve(img);
            }
        });
    });
    document.querySelectorAll('img[data-src]').forEach(img => imgObs.observe(img));
}

/* ══════════════════════════════════════════════════
   BADGE POP — keyframes via JS (si no están en CSS)
══════════════════════════════════════════════════ */
function injectBadgePopStyle() {
    if (document.getElementById('pyw-pop-style')) return;
    const style = document.createElement('style');
    style.id = 'pyw-pop-style';
    style.textContent = `
        @keyframes popBadge {
            0%   { transform: scale(1); }
            40%  { transform: scale(1.6); }
            70%  { transform: scale(0.9); }
            100% { transform: scale(1); }
        }
        .badge.pop { animation: popBadge 0.45s ease forwards; }

        /* Card estilos inline para ofertas-grid */
        .card-producto {
            background: var(--card-bg);
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            overflow: hidden;
            transition: transform 0.3s, box-shadow 0.3s;
            position: relative;
            display: flex;
            flex-direction: column;
        }
        .card-producto:hover {
            transform: translateY(-6px);
            box-shadow: 0 20px 50px rgba(0,229,209,0.15);
        }
        .card-badge-oferta {
            position: absolute;
            top: 12px; left: 12px;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            color: #fff;
            font-size: 0.65rem;
            font-weight: 700;
            letter-spacing: 1.5px;
            padding: 4px 10px;
            border-radius: 20px;
            z-index: 2;
            font-family: 'Orbitron', monospace;
        }
        .card-img-wrap {
            height: 180px;
            overflow: hidden;
            background: var(--surface-2);
            display: flex; align-items: center; justify-content: center;
            position: relative;
        }
        .card-img {
            width: 100%; height: 100%;
            object-fit: contain;
            padding: 16px;
            transition: transform 0.4s ease;
        }
        .card-producto:hover .card-img { transform: scale(1.08); }
        .card-img-glow {
            position: absolute; inset: 0;
            background: radial-gradient(circle at center, rgba(0,229,209,0.08), transparent 70%);
            pointer-events: none;
        }
        .card-body { padding: 18px; display: flex; flex-direction: column; gap: 8px; flex: 1; }
        .card-cat {
            font-size: 0.65rem;
            font-family: 'Orbitron', monospace;
            letter-spacing: 1.5px;
            text-transform: uppercase;
            color: var(--accent);
        }
        .card-nombre { font-size: 1rem; font-weight: 600; color: var(--text-main); line-height: 1.3; }
        .card-precio-row { display: flex; align-items: center; gap: 8px; }
        .card-precio { font-size: 1.2rem; font-weight: 700; color: var(--primary); font-family: 'Orbitron', monospace; }
        .w-100 { width: 100%; margin-top: auto; }

        /* Slider cards */
        .products-slider {
            display: flex;
            gap: 24px;
            transition: transform 0.45s cubic-bezier(0.25,0.46,0.45,0.94);
            will-change: transform;
            padding: 8px 2px 20px;
        }
        .slider-card {
            min-width: calc(25% - 18px);
            background: var(--card-bg);
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            overflow: hidden;
            transition: transform 0.3s, box-shadow 0.3s;
            flex-shrink: 0;
        }
        @media(max-width:1280px){ .slider-card{ min-width:calc(33.33% - 16px); } }
        @media(max-width:960px) { .slider-card{ min-width:calc(50% - 12px); } }
        @media(max-width:600px) { .slider-card{ min-width:100%; } }
        .slider-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,229,209,0.15); }
        .slider-card-img-wrap {
            height: 190px; overflow: hidden;
            background: var(--surface-2);
            display: flex; align-items: center; justify-content: center;
            position: relative;
        }
        .slider-card-img-wrap img {
            width: 100%; height: 100%; object-fit: contain; padding: 16px;
            transition: transform 0.4s ease;
        }
        .slider-card:hover .slider-card-img-wrap img { transform: scale(1.06); }
        .slider-card-overlay {
            position: absolute; inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.2), transparent);
            pointer-events: none;
        }
        .slider-card-body { padding: 16px; display: flex; flex-direction: column; gap: 6px; }
        .slider-card-cat { font-size: 0.62rem; font-family: 'Orbitron', monospace; color: var(--accent); letter-spacing: 1.5px; text-transform: uppercase; }
        .slider-card-body h4 { font-size: 0.95rem; font-weight: 600; color: var(--text-main); line-height: 1.3; }
        .slider-card-precio { font-size: 1.1rem; font-weight: 700; color: var(--primary); font-family: 'Orbitron', monospace; }
        .slider-card-body .btn-primary { margin-top: 8px; width: 100%; }

        /* Dots */
        .slider-dots { display: flex; justify-content: center; gap: 8px; margin-top: 16px; }
        .slider-dot {
            width: 8px; height: 8px;
            border-radius: 50%; border: none;
            background: var(--glass-border);
            transition: all 0.3s; cursor: none;
        }
        .slider-dot.active {
            width: 24px; border-radius: 4px;
            background: var(--accent);
            box-shadow: 0 0 8px var(--accent-glow);
        }
    `;
    document.head.appendChild(style);
}

/* ══════════════════════════════════════════════════
   INIT PRINCIPAL
══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

    // ── Exponer clases globalmente ────────────────
    window.Producto = Producto;
    window.Carrito  = Carrito;

    // ── Instanciar carrito global ─────────────────
    window.miCarrito = new Carrito();
    window.miCarrito.notificarUI();

    // ── Estilos dinámicos ─────────────────────────
    injectBadgePopStyle();

    // ── Módulos ───────────────────────────────────
    initTema();
    initCursor();
    initParticulas();
    initNavbar();
    initReveal();
    initStatsCounter();
    initMagnetic();
    initParallax();
    initCategorias();
    initHeroVideo();
    initHeroTyping();
    initCountdown();
    initLazyImages();

    // ── Render de secciones dinámicas ────────────
    renderOfertasGrid();
    initSlider();
    initNewsletter();

    // ── Accesibilidad: skip a contenido ──────────
    document.addEventListener('keydown', e => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });

});