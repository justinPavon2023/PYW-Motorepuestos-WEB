/**
 * POO - ABSTRACCIÓN Y CLASE BASE
 */
class EntidadPyW {
    constructor(id, nombre) {
        if (this.constructor === EntidadPyW) throw new Error("Clase abstracta.");
        this.id = id;
        this.nombre = nombre;
    }
    obtenerDetalles() { throw new Error("Debe implementarse."); }
}

/**
 * POO - HERENCIA
 */
class Producto extends EntidadPyW {
    constructor(id, nombre, precio, categoria, img) {
        super(id, nombre);
        this.precio = precio;
        this.categoria = categoria;
        this.img = img;
    }
    // POO - POLIMORFISMO
    obtenerDetalles() { return `${this.nombre} - C$${this.precio.toFixed(2)}`; }
}

window.Producto = Producto;