document.addEventListener('DOMContentLoaded', () => {
    const lista = document.getElementById('lista-carrito-page');
    const totalUI = document.getElementById('total-precio-page');
    
    function renderizarPaginaCarrito() {
        if(!lista) return;
        lista.innerHTML = '';
        const items = window.miCarrito.obtenerListaItems();
        
        if (items.length === 0) { 
            lista.innerHTML = '<p class="text-center text-muted py-4">Tu carrito está vacío.</p>'; 
            totalUI.innerText = 'C$ 0.00'; 
            return; 
        }

        items.forEach(item => {
            lista.innerHTML += `
                <div class="item-carrito-page">
                    <div class="item-info-page">
                        <h4>${item.producto.nombre}</h4>
                        <span class="text-primary font-weight-bold">C$ ${item.producto.precio.toFixed(2)}</span>
                    </div>
                    <div>x ${item.cantidad}</div>
                    <button class="btn-eliminar-page" onclick="window.miCarrito.eliminarProducto('${item.producto.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            `;
        });
        totalUI.innerText = `C$ ${window.miCarrito.obtenerTotal().toFixed(2)}`;
    }

    // Escuchar cambios en el carrito
    document.addEventListener('carritoActualizado', renderizarPaginaCarrito);
    
    // Render Inicial
    setTimeout(renderizarPaginaCarrito, 100); // Pequeño delay para asegurar que main.js instanció el carrito
});