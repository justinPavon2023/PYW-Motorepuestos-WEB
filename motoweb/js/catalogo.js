document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('gridProductos');
    const botonesFiltro = document.querySelectorAll('.btn-filtro');
    
    if(!grid) return;

    // Base de Datos Simulada completa (Uniendo instancia Producto con descripciones)
    const inventario = [
        // ── MOTOR ──
        { prod: new Producto('m1', 'Carburador Universal PZ30', 850.00, 'motor', './assets/carburador.png'), desc: 'Mejora la mezcla y optimiza la potencia de tu motor con máxima eficiencia en cualquier altitud.' },
        { prod: new Producto('m2', 'Balancines Premium', 350.00, 'motor', './assets/balancin.png'), desc: 'Balancines de válvulas reforzados para una apertura precisa y vida útil prolongada.' },
        { prod: new Producto('m3', 'Disco de Clutch Fricción', 450.00, 'motor', './assets/clutch.png'), desc: 'Discos de alto agarre térmico, evita deslizamientos indeseados al acelerar.' },
        { prod: new Producto('m4', 'Filtro de Aire Alto Flujo', 220.00, 'motor', './assets/filtro.png'), desc: 'Aumenta el ingreso de aire purificado obteniendo mejor respuesta de aceleración.' },
        { prod: new Producto('m5', 'Retenedores de Aceite', 180.00, 'motor', './assets/reten.png'), desc: 'Juego de sellos resistentes a la degradación por altas temperaturas.' },

        // ── ELÉCTRICO ──
        { prod: new Producto('e1', 'CDI Racing Alto Rendimiento', 400.00, 'electrico', './assets/CDI.png'), desc: 'CDI sin límite de RPM. Incrementa el poder de la chispa y tu velocidad tope.' },
        { prod: new Producto('e2', 'Bobina Alta Tensión', 320.00, 'electrico', './assets/bobina.png'), desc: 'Genera una chispa mucho más potente para una quema de combustible limpia.' },
        { prod: new Producto('e3', 'Plato de Bobinas Estator', 750.00, 'electrico', './assets/platobobina.png'), desc: 'Asegura una carga eléctrica estable para la batería y luces del vehículo.' },
        { prod: new Producto('e4', 'Regulador de Voltaje', 280.00, 'electrico', './assets/reguladorvoltaje.png'), desc: 'Mantiene la tensión a raya para evitar que se quemen los accesorios LED.' },
        { prod: new Producto('e5', 'Motor de Arranque 12V', 1100.00, 'electrico', './assets/motoresarranque.png'), desc: 'Motor de arranque magnético de respuesta inmediata. Encendido súper suave.' },
        { prod: new Producto('e6', 'Bombillo LED H4 8000LM', 350.00, 'electrico', './assets/bombillos.png'), desc: 'Luz ultra blanca de bajo consumo con tecnología disipadora de aluminio.' },
        { prod: new Producto('e7', 'Switch de Ignición', 420.00, 'electrico', './assets/switchignicion.png'), desc: 'Cilindro reforzado anti-robo. Incluye juego de llaves originales.' },
        { prod: new Producto('e8', 'Relay de Arranque Universal', 150.00, 'electrico', './assets/relay.png'), desc: 'Paso de corriente seguro para sistemas de arranque automáticos.' },

        // ── FRENOS ──
        { prod: new Producto('f1', 'Pastillas Cerámicas', 250.00, 'frenos', './assets/pastillasfrenos.png'), desc: 'Pastillas ecológicas sin asbesto. Cero ruidos y respuesta agresiva de frenado.' },
        { prod: new Producto('f2', 'Bandas de Freno Trasero', 180.00, 'frenos', './assets/bandafreno.png'), desc: 'Zapatas de alta fricción. Diseño ranurado para expulsar polvo y agua.' },
        { prod: new Producto('f3', 'Disco Ventilado Delantero', 650.00, 'frenos', './assets/discosfrenos.png'), desc: 'Disco ranurado diseñado para disipar el calor rápidamente en descensos.' },
        { prod: new Producto('f4', 'Campana de Freno Trasera', 850.00, 'frenos', './assets/campanas.png'), desc: 'Tambor de aleación robusta, previene ovalamientos bajo uso extremo.' },

        // ── SUSPENSIÓN & TRANSMISIÓN ──
        { prod: new Producto('s1', 'Amortiguadores Traseros Pro', 1450.00, 'suspension', './assets/amoritguadores.png'), desc: 'Amortiguadores recargados con gas nitrógeno. Confort máximo en cualquier bache.' },
        { prod: new Producto('s2', 'Kit de Arrastre Racing', 950.00, 'transmision', './assets/kits.png'), desc: 'Incluye cadena, piñón y catalina de acero al carbono enduro-endurecido.' },
        { prod: new Producto('s3', 'Cadena Reforzada O-Ring', 650.00, 'transmision', './assets/cadena.png'), desc: 'Sellos de goma O-Ring que retienen la lubricación internamente.' },
        { prod: new Producto('s4', 'Rodamientos Alta Velocidad', 150.00, 'suspension', './assets/rodamiento.png'), desc: 'Balineras de precisión selladas al 100% contra el agua, lodo y polvo.' },
        { prod: new Producto('s5', 'Tensor de Cadena Automático', 200.00, 'transmision', './assets/tensores.png'), desc: 'Sistema ajustable que evita saltos y desgaste prematuro de tu kit.' },
        { prod: new Producto('s6', 'Eje Trasero Reforzado', 280.00, 'suspension', './assets/eje.png'), desc: 'Eje de acero templado, ideal para llevar cargas pesadas sin torceduras.' },

        // ── ACCESORIOS ──
        { prod: new Producto('a1', 'Pito Doble Tono', 160.00, 'accesorios', './assets/pitos.png'), desc: 'Bocina estruendosa dual, garantiza ser escuchado en el tráfico.' },
        { prod: new Producto('a2', 'Cunas de Dirección', 240.00, 'suspension', './assets/cunasdireccionales.png'), desc: 'Juego de pistas y balines para devolverle la suavidad al timón.' },
        { prod: new Producto('a3', 'Cables de Acelerador y Clutch', 120.00, 'accesorios', './assets/cables.png'), desc: 'Guayas recubiertas en teflón para una respuesta suave y anti-cortes.' },
        { prod: new Producto('a4', 'Cauchos Anti-Vibración', 90.00, 'accesorios', './assets/caucho.png'), desc: 'Juego de bushings de hule para reducir el impacto en campanas traseras.' }
    ];

    function renderizarCatalogo(filtro = 'todos') {
        // Efecto Fade Out
        grid.style.opacity = '0';
        
        setTimeout(() => {
            grid.innerHTML = '';
            // Filtrar productos
            const filtrados = filtro === 'todos' ? inventario : inventario.filter(item => item.prod.categoria === filtro);
            
            // Validar si la categoría está vacía
            if(filtrados.length === 0) {
                grid.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-box-open"></i>
                        <h3>No hay productos disponibles</h3>
                        <p class="text-muted">Pronto traeremos nuevo stock para la categoría: ${filtro.toUpperCase()}</p>
                    </div>
                `;
            } else {
                // Renderizar productos dinámicamente
                filtrados.forEach((item, index) => {
                    const { id, nombre, precio, categoria, imagen } = item.prod;
                    
                    // Lógica para asignar etiquetas (Badges) interactivas visuales
                    let badgeHTML = '';
                    if(index === 0 || index === 8) badgeHTML = `<div class="card-badge badge-new">NUEVO</div>`;
                    else if (index === 2 || index === 5) badgeHTML = `<div class="card-badge badge-hot">Más Vendido</div>`;
                    else if (index === 7 || index === 11) badgeHTML = `<div class="card-badge badge-sale">-15% OFF</div>`;

                    grid.innerHTML += `
                        <div class="card-producto">
                            ${badgeHTML}
                            <img src="${imagen}" alt="${nombre}" class="card-img" onerror="this.src='./assets/pyw.png'">
                            <h4>${nombre}</h4>
                            <p class="desc-producto">${item.desc}</p>
                            
                            <div class="price-wrap">
                                <span class="price-main">C$ ${precio.toFixed(2)}</span>
                            </div>
                            
                            <button class="btn-primary w-100" onclick="window.miCarrito.agregarProducto(new Producto('${id}', '${nombre}', ${precio}, '${categoria}', '${imagen}'))">
                                <i class="fas fa-cart-plus"></i> Agregar
                            </button>
                        </div>
                    `;
                });
            }
            // Efecto Fade In
            grid.style.opacity = '1';
        }, 250); // Mismo tiempo de la transición CSS
    }

    // 1. Inicializar la vista base con Todos los productos
    renderizarCatalogo('todos');

    // 2. Manejar eventos dinámicos de botones de filtrado
    botonesFiltro.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remover estado activo de todos
            botonesFiltro.forEach(b => b.classList.remove('active'));
            // Aplicarlo solo al botón clickeado
            e.target.classList.add('active');
            
            // Capturar la categoría (data-filtro)
            const categoria = e.target.getAttribute('data-filtro');
            renderizarCatalogo(categoria);
        });
    });
});