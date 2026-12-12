// ===============================================
// TIENDA UMMA PETS (catalogo-completo.html)
// ===============================================

import {
    Producto,
    productos,
    aplicarDescuento,
    buscarProducto,
    calcularTotal,
    calcularPorcentaje,
    verificarStock
} from "./producto.js";
import {
    leerCarrito,
    leerStock,
    guardarCarrito,
    guardarStock,
    borrarCarritoGuardado
} from "./almacenamiento.js";

const URL_PRODUCTOS = "../data/productos.json";

// ---------- SELECCIÓN DE ELEMENTOS ----------
const listaProductos = document.querySelector("#lista-productos");
const listaCarrito = document.querySelector("#lista-carrito");
const resumenCarrito = document.querySelector("#resumen-carrito");
const cajaMensaje = document.querySelector("#mensaje");
const botonesFiltro = document.querySelectorAll(".filtro");
const botonComprar = document.querySelector("#boton-comprar");
const mensajeCarga = document.querySelector("#cargando");

// ---------- ESTADO ----------
let carritoWeb = leerCarrito();
let categoriaActual = "todos";
let textoBusqueda = "";
let temporizadorMensaje;

// ---------- UTILIDADES ----------
const formatearPrecio = (valor) => "$" + valor.toLocaleString("es-AR");

const textoCantidad = (cantidad) => cantidad + (cantidad === 1 ? " producto" : " productos");

function contarUnidades(carrito) {
    const cantidades = {};
    carrito.forEach(nombre => {
        cantidades[nombre] = (cantidades[nombre] ?? 0) + 1;
    });
    return cantidades;
}

function obtenerTotalFinal() {
    const total = calcularTotal(carritoWeb);
    return aplicarDescuento(total, calcularPorcentaje(total));
}

// ---------- CONSUMO DE DATOS (fetch + async/await) ----------
async function cargarProductos() {
    mensajeCarga.hidden = false;
    try {
        const respuesta = await fetch(URL_PRODUCTOS);
        if (!respuesta.ok) {
            throw new Error("El servidor respondió con el estado " + respuesta.status + ".");
        }
        const datos = await respuesta.json();
        const stockGuardado = leerStock();
        productos.push(...datos.map(({ id, nombre, categoria, precio, stock, imagen }) =>
            new Producto(id, nombre, categoria, precio, stockGuardado[id] ?? stock, imagen)
        ));
        aplicarFiltros();
        renderizarCarrito();
    } catch (error) {
        listaProductos.innerHTML = `<p class="vacio">No se pudieron cargar los productos.</p>`;
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "No pudimos cargar el catálogo. " + error.message,
            footer: "Revisá tu conexión y recargá la página."
        });
    } finally {
        mensajeCarga.hidden = true;
    }
}

// ---------- FEEDBACK VISUAL ----------
function mostrarMensaje(texto, tipo) {
    cajaMensaje.textContent = texto;
    cajaMensaje.className = "mensaje mensaje--" + tipo;
    clearTimeout(temporizadorMensaje);
    temporizadorMensaje = setTimeout(() => {
        cajaMensaje.textContent = "";
        cajaMensaje.className = "mensaje";
    }, 3000);
}

// ---------- RENDERIZADO DINÁMICO ----------
function renderizarProductos(lista) {
    if (lista.length === 0) {
        listaProductos.innerHTML = `<p class="vacio">No se encontraron productos.</p>`;
        return;
    }
    listaProductos.innerHTML = lista.map(({ id, nombre, precio, stock, imagen }) => `
        <article class="tarjeta">
            <img src="../assets/${imagen}" alt="${nombre}" loading="lazy">
            <h3 class="tarjeta__nombre">${nombre}</h3>
            <p>${formatearPrecio(precio)}</p>
            <p class="tarjeta__stock">${stock > 0 ? "Stock: " + stock : "Sin stock"}</p>
            <button class="boton boton--agregar" data-id="${id}" ${stock === 0 ? "disabled" : ""}>Agregar al carrito</button>
        </article>
    `).join("");
}

function renderizarCarrito() {
    if (carritoWeb.length === 0) {
        listaCarrito.innerHTML = `<li class="vacio">Tu carrito está vacío.</li>`;
        resumenCarrito.innerHTML = "";
        return;
    }
    listaCarrito.innerHTML = Object.entries(contarUnidades(carritoWeb)).map(([nombre, cantidad]) => `
        <li class="carrito__item">
            <span class="tarjeta__nombre">${nombre}</span>
            <div class="carrito__cantidad">
                <button class="carrito__restar" data-nombre="${nombre}" aria-label="Restar una unidad de ${nombre}">−</button>
                <span>${cantidad}</span>
                <button class="carrito__sumar" data-nombre="${nombre}" aria-label="Sumar una unidad de ${nombre}">+</button>
            </div>
            <span>${formatearPrecio((buscarProducto(nombre)?.precio ?? 0) * cantidad)}</span>
            <button class="carrito__quitar" data-nombre="${nombre}" aria-label="Quitar ${nombre} del carrito">✕</button>
        </li>
    `).join("");
    const total = calcularTotal(carritoWeb);
    const porcentaje = calcularPorcentaje(total);
    resumenCarrito.innerHTML = `
        <p>Subtotal: ${formatearPrecio(total)}</p>
        <p>Descuento: ${porcentaje}%</p>
        <p class="carrito__total">Total: ${formatearPrecio(aplicarDescuento(total, porcentaje))}</p>
    `;
}

function aplicarFiltros() {
    const filtrados = productos.filter(producto =>
        (categoriaActual === "todos" || producto.categoria === categoriaActual) &&
        producto.nombre.includes(textoBusqueda)
    );
    renderizarProductos(filtrados);
}

// ---------- ACCIONES DEL CARRITO ----------
// Cada acción sigue los mismos 3 pasos: 1) actualizar el array, 2) guardar en localStorage, 3) renderizar.
function agregarAlCarritoWeb(nombre) {
    const producto = buscarProducto(nombre);
    if (!producto) {
        return;
    }
    const unidadesEnCarrito = contarUnidades(carritoWeb)[nombre] ?? 0;
    if (producto.hayStock(unidadesEnCarrito + 1)) {
        carritoWeb.push(nombre);
        guardarCarrito(carritoWeb);
        renderizarCarrito();
        mostrarMensaje("Agregaste " + nombre + " al carrito.", "exito");
    } else {
        Swal.fire({
            icon: "warning",
            title: "Sin stock",
            text: "No hay más unidades disponibles de " + nombre + "."
        });
    }
}

function restarUnidadCarrito(nombre) {
    carritoWeb.splice(carritoWeb.indexOf(nombre), 1);
    guardarCarrito(carritoWeb);
    renderizarCarrito();
    mostrarMensaje("Quitaste una unidad de " + nombre + ".", "exito");
}

function quitarProductoCarrito(nombre) {
    carritoWeb = carritoWeb.filter(item => item !== nombre);
    guardarCarrito(carritoWeb);
    renderizarCarrito();
    mostrarMensaje("Quitaste " + nombre + " del carrito.", "exito");
}

async function vaciarCarritoWeb() {
    if (carritoWeb.length === 0) {
        mostrarMensaje("El carrito ya está vacío.", "error");
        return;
    }
    const { isConfirmed } = await Swal.fire({
        icon: "question",
        title: "¿Vaciar el carrito?",
        text: "Se van a quitar todos los productos.",
        showCancelButton: true,
        confirmButtonText: "Sí, vaciar",
        cancelButtonText: "Cancelar"
    });
    if (!isConfirmed) {
        return;
    }
    carritoWeb = [];
    borrarCarritoGuardado();
    renderizarCarrito();
    mostrarMensaje("Vaciaste el carrito.", "exito");
}

// ---------- CONFIRMACIÓN DE COMPRA ----------
async function comprarWeb() {
    if (carritoWeb.length === 0) {
        Swal.fire({
            icon: "error",
            title: "Carrito vacío",
            text: "Agregá productos antes de comprar."
        });
        return;
    }
    const { isConfirmed } = await Swal.fire({
        icon: "question",
        title: "¿Confirmás la compra?",
        text: textoCantidad(carritoWeb.length) + ". Total a pagar: " + formatearPrecio(obtenerTotalFinal()),
        showCancelButton: true,
        confirmButtonText: "Sí, comprar",
        cancelButtonText: "Seguir viendo"
    });
    if (!isConfirmed) {
        return;
    }
    botonComprar.disabled = true;
    botonComprar.textContent = "Procesando...";
    mostrarMensaje("Verificando stock...", "exito");
    try {
        await verificarStock(carritoWeb);
        procesarCompra();
    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "No se pudo finalizar la compra: " + error.message,
            footer: "Revisá tu carrito e intentá de nuevo."
        });
    } finally {
        botonComprar.disabled = false;
        botonComprar.textContent = "Finalizar compra";
    }
}

// Hace la compra: descuenta stock y vacía el carrito.
function procesarCompra() {
    const totalFinal = obtenerTotalFinal();
    const cantidad = carritoWeb.length;

    carritoWeb.forEach(nombre => buscarProducto(nombre)?.vender(1));
    carritoWeb = [];
    guardarStock(productos);
    borrarCarritoGuardado();
    renderizarCarrito();
    aplicarFiltros();
    resumenCarrito.innerHTML = `
        <p class="carrito__total">¡Compra realizada!</p>
        <p>Total pagado: ${formatearPrecio(totalFinal)}</p>
    `;
    Swal.fire({
        icon: "success",
        title: "¡Compra realizada!",
        text: textoCantidad(cantidad) + ". Total pagado: " + formatearPrecio(totalFinal),
        draggable: true
    });
}

// ---------- EVENTOS ----------
document.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button");
    if (boton === null) {
        return;
    }
    const { id, dataset, classList } = boton;

    if (classList.contains("boton--agregar")) {
        agregarAlCarritoWeb(productos.find(producto => producto.id === parseInt(dataset.id))?.nombre);
    } else if (classList.contains("carrito__sumar")) {
        agregarAlCarritoWeb(dataset.nombre);
    } else if (classList.contains("carrito__restar")) {
        restarUnidadCarrito(dataset.nombre);
    } else if (classList.contains("carrito__quitar")) {
        quitarProductoCarrito(dataset.nombre);
    } else if (classList.contains("filtro")) {
        categoriaActual = dataset.categoria;
        botonesFiltro.forEach(otro => otro.classList.remove("filtro--activo"));
        classList.add("filtro--activo");
        aplicarFiltros();
    } else if (id === "boton-comprar") {
        comprarWeb();
    } else if (id === "boton-vaciar") {
        vaciarCarritoWeb();
    }
});

document.addEventListener("input", (evento) => {
    if (evento.target.id === "buscador") {
        textoBusqueda = evento.target.value.trim().toLowerCase();
        aplicarFiltros();
    }
});

document.addEventListener("keydown", (evento) => {
    if (evento.target.id === "buscador" && evento.key === "Escape") {
        evento.target.value = "";
        textoBusqueda = "";
        aplicarFiltros();
    }
});

// ---------- INICIO ----------
cargarProductos();

// ---------- TEMPORIZADOR ----------
setTimeout(() => {
    const cantidad = carritoWeb.length;
    const aviso = cantidad > 0
        ? "Tenés " + textoCantidad(cantidad) + " en tu carrito. "
        : "";
    mostrarMensaje(aviso + "Descuentos: 5% desde $50.000 y 10% desde $100.000.", "exito");
}, 4000);