// ===============================================
// PRODUCTO Y LÓGICA DEL CARRITO - UMMA PETS
// ===============================================

// ---------- CLASE ----------
export class Producto {
    constructor(id, nombre, categoria, precio, stock, imagen) {
        this.id = id;
        this.nombre = nombre;
        this.categoria = categoria;
        this.precio = precio;
        this.stock = stock;
        this.imagen = imagen;
    }

    // Informa si hay stock suficiente (devuelve true o false).
    hayStock(cantidad) {
        return this.stock >= cantidad;
    }

    // Modifica el estado del objeto: resta stock al vender.
    vender(cantidad) {
        this.stock = this.stock - cantidad;
    }
}

// ---------- DATOS ----------
// Se completa desde main.js con lo que llega del archivo JSON.
export const productos = [];

// ---------- CÁLCULOS ----------
export const aplicarDescuento = (total, porcentaje) => total - (total * porcentaje) / 100;

export function buscarProducto(nombre) {
    return productos.find(producto => producto.nombre === nombre);
}

export function calcularTotal(carrito) {
    return carrito.reduce((total, nombre) => total + (buscarProducto(nombre)?.precio ?? 0), 0);
}

export function calcularPorcentaje(total) {
    if (total > 100000) {
        return 10;
    } else if (total > 50000) {
        return 5;
    } else {
        return 0;
    }
}

// ---------- PROMESA (simulación de verificación de stock) ----------
export function verificarStock(carrito) {
    return new Promise((resolve, reject) => {
        if (carrito.length === 0) {
            reject(new Error("agregá productos antes de comprar."));
            return;
        }
        setTimeout(() => {
            const cantidades = {};
            carrito.forEach(nombre => {
                cantidades[nombre] = (cantidades[nombre] ?? 0) + 1;
            });
            for (const [nombre, cantidad] of Object.entries(cantidades)) {
                const producto = buscarProducto(nombre);
                if (!producto || !producto.hayStock(cantidad)) {
                    reject(new Error("no hay stock suficiente de " + nombre + "."));
                    return;
                }
            }
            resolve(true);
        }, 1500);
    });
}