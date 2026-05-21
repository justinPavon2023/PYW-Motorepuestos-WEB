/**
 * POO - ENCAPSULAMIENTO Y ESTRUCTURAS DE DATOS
 */
class Carrito {
    #items; // Propiedad privada

    constructor() {
        this.#items = new Map(); // Estructura Map para O(1)
        this.cargarCarrito();
    }

    agregarProducto(producto, cantidad = 1) {
        if (this.#items.has(producto.id)) {
            this.#items.get(producto.id).cantidad += cantidad;
        } else {
            this.#items.set(producto.id, { producto, cantidad });
        }
        this.guardarCarrito();
        this.notificarUI();
    }

    eliminarProducto(id) {
        if(this.#items.has(id)) {
            this.#items.delete(id);
            this.guardarCarrito();
            this.notificarUI();
        }
    }

    obtenerTotal() {
        let total = 0;
        for (let item of this.#items.values()) total += item.producto.precio * item.cantidad;
        return total;
    }

    obtenerListaItems() { return Array.from(this.#items.values()); }
    
    obtenerConteoTotal() {
        let cant = 0;
        for (let item of this.#items.values()) cant += item.cantidad;
        return cant;
    }

    guardarCarrito() { localStorage.setItem('pyw_cart_v4', JSON.stringify(Array.from(this.#items.entries()))); }
    
    cargarCarrito() {
        const data = JSON.parse(localStorage.getItem('pyw_cart_v4'));
        if (data) {
            this.#items = new Map(data.map(([id, item]) => [
                id, { producto: new Producto(item.producto.id, item.producto.nombre, item.producto.precio, item.producto.categoria, item.producto.img), cantidad: item.cantidad }
            ]));
        }
    }

    notificarUI() {
        const badge = document.getElementById('cart-count');
        if(badge) badge.innerText = this.obtenerConteoTotal();
        // Disparar evento personalizado para que las páginas se enteren
        document.dispatchEvent(new CustomEvent('carritoActualizado', { detail: this }));
    }
}

window.Carrito = Carrito;