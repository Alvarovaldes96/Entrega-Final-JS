# Umma Pets

Tienda online de alimentos y accesorios para perros y gatos, con un simulador de compra desarrollado en JavaScript.

## Descripción

Umma Pets es un sitio web de un emprendimiento familiar de productos para mascotas. Está formado por cinco páginas: inicio, alimentos, accesorios, catálogo completo y nosotros.

El **objetivo del trabajo final** es aplicar los contenidos del curso de JavaScript en un simulador completo de e-commerce. El circuito de compra se recorre de punta a punta, sin registro ni login:

**ver productos → seleccionar → carrito → modificar cantidades → calcular total → confirmar compra**

El simulador funciona en `paginas/catalogo-completo.html`.

## Tecnologías

- **HTML5**: estructura semántica y SEO básico (metaetiquetas y Open Graph).
- **CSS3**: estilos propios con Flexbox, Grid y diseño responsive (BEM para los nombres de clases).
- **JavaScript (ES6+)**: módulos, clases, programación asincrónica y manipulación del DOM.
- **JSON**: base de datos simulada de productos.
- **[SweetAlert2](https://sweetalert2.github.io/)**: ventanas de confirmación y avisos, en lugar de `alert`, `confirm` y `prompt`.
- **Git y GitHub**: control de versiones y publicación.

## Funcionalidades

- Carga del catálogo desde un archivo JSON, con manejo de errores si falla la carga.
- Búsqueda de productos por nombre (la tecla `Esc` borra la búsqueda).
- Filtro por categoría: Todos, Alimentos y Accesorios.
- Agregado de productos al carrito, con control de stock.
- Modificación de cantidades con los botones **−** y **+**, y eliminación de un producto con **✕**.
- Cálculo de subtotal, descuento automático (5% desde $50.000 y 10% desde $100.000) y total.
- Vaciado del carrito con confirmación.
- Confirmación de la compra con resumen del total, verificación de stock simulada y descuento del stock vendido.
- Persistencia: el carrito y el stock se mantienen al recargar la página.
- Avisos en pantalla para cada acción del usuario.

## Conceptos aplicados

| Concepto | Dónde verlo |
|---|---|
| Clases y objetos (`class Producto`, métodos `hayStock` y `vender`) | `js/producto.js` |
| Arrays de objetos en archivo `.json` | `data/productos.json` |
| Funciones de orden superior: `map`, `filter`, `find`, `reduce`, `forEach` | `js/main.js`, `js/producto.js`, `js/almacenamiento.js` |
| Funciones flecha | `aplicarDescuento` en `js/producto.js` |
| Operador ternario, operador OR (`\|\|`), `??` y `?.` | `js/main.js`, `js/producto.js` |
| Desestructuración (destructuring) | `js/main.js`, `js/almacenamiento.js` |
| Promesas | `verificarStock` en `js/producto.js` |
| `fetch` con `async`/`await`, `try`/`catch`/`finally` | `cargarProductos` y `comprarWeb` en `js/main.js` |
| Manipulación del DOM (`querySelector`, `innerHTML`, `classList`, `dataset`) | `js/main.js` |
| Eventos (`click` delegado con `closest`, `input`, `keydown`) | sección EVENTOS de `js/main.js` |
| `localStorage`: guardar, modificar, borrar | `js/almacenamiento.js` |
| Temporizadores (`setTimeout`) | `js/main.js` y `js/producto.js` |
| Módulos ES (`import` / `export`) | los tres archivos `.js` |
| Librería externa (SweetAlert2) | confirmaciones y avisos en `js/main.js` |

### Estructura del proyecto

```
index.html
readme.md
img/           imágenes, logos e íconos
css/           style.css
data/          productos.json (base de datos simulada)
js/
  producto.js        clase Producto, cálculos y verificación de stock
  almacenamiento.js  lectura, guardado y borrado en localStorage
  main.js            carga de datos, DOM, eventos y ventanas de SweetAlert2
paginas/       alimentos, accesorios, catálogo completo y nosotros
```


## Deploy

Sitio publicado: https://github.com/Alvarovaldes96/Entrega-Final-JS.git

## Autor

Valdés, Álvaro

Trabajo final del curso de JavaScript, carrera de Desarrollo Full Stack.