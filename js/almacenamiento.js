// ===============================================
// PERSISTENCIA (localStorage) - UMMA PETS
// ===============================================

const CLAVE_CARRITO = "umma_carrito";
const CLAVE_STOCK = "umma_stock";

// ---------- LEER ----------
function leerStorage(clave, valorInicial) {
    try {
        return JSON.parse(localStorage.getItem(clave)) ?? valorInicial;
    } catch (error) {
        return valorInicial;
    }
}

export const leerCarrito = () => leerStorage(CLAVE_CARRITO, []);

export const leerStock = () => leerStorage(CLAVE_STOCK, {});

// ---------- GUARDAR / MODIFICAR ----------
export function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

export function guardarStock(productos) {
    const stockPorId = {};
    productos.forEach(({ id, stock }) => {
        stockPorId[id] = stock;
    });
    localStorage.setItem(CLAVE_STOCK, JSON.stringify(stockPorId));
}

// ---------- BORRAR / VACIAR ----------
export function borrarCarritoGuardado() {
    localStorage.removeItem(CLAVE_CARRITO);
}