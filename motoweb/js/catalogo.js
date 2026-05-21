document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('gridProductos');
    const botonesFiltro = document.querySelectorAll('.btn-filtro');
    
    if(!grid) return;

    // Base de Datos Simulada instanciando Objetos
    const inventario = [
        new Producto('c1', 'Amortiguadores Pro', 1250.00, 'suspension', ''),
        new Producto('c2', 'Carburador Universal', 850.00, 'motor', ''),
        new Producto('c3', 'Bobina de Encendido', 450.00, 'electrico', ''),
        new Producto('c4', 'Pastillas de Freno', 180.00, 'frenos', '')
    ];

    function renderizarCatalogo(filtro = 'todos') {
        grid.innerHTML = '';
        const filtrados = filtro === 'todos' ? inventario : inventario.filter(p => p.categoria === filtro);
        
        filtrados.forEach(prod => {
            grid.innerHTML += `
                <div class="card-producto">
                    <h4 class="mb-4">${prod.nombre}</h4>
                    <p class="text-primary" style="font-size:1.2rem; font-weight:bold; margin-bottom:20px;">C$ ${prod.precio.toFixed(2)}</p>
                    <button class="btn-primary w-100" onclick="window.miCarrito.agregarProducto(new Producto('${prod.id}', '${prod.nombre}', ${prod.precio}, '${prod.categoria}', ''))">Agregar</button>
                </div>
            `;
        });
    }

    botonesFiltro.forEach(btn => {
        btn.addEventListener('click', (e) => {
            botonesFiltro.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderizarCatalogo(e.target.dataset.filtro);
        });
    });

    renderizarCatalogo();
});