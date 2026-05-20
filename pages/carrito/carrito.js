// Obtiene el carrito desde localStorage. Si no existe, devuelve un array vacío.
function obtenerCarrito() 
{
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

// Carga los productos del carrito en la tabla HTML y calcula el total a pagar.
function cargarProductosCarrito() 
{
    let tabla = document.getElementById("tabla-carrito");
    let carrito = obtenerCarrito();
    let total = 0
    // para cada elemento de la lista del carrito inserto sus datos en la tabla
    carrito.forEach(producto =>
    {
        tabla.innerHTML += `
            <tr>
                <td>${producto.nombre}</td>
                <td>${producto.cantidad}</td>
                <td>${producto.precio}</td>
            </tr>`;
        let precio = parseInt(producto.precio.replace("$", "")); // le saco el simbolo pesos asi puedo hacer las cuentas 
        total += precio * producto.cantidad; // parseo a enteros y acumulo el el precio para su total, tmb puedo usar el reduce
    });
    // donde vamos a cambiar el total depende el carrito
    document.getElementById("valor-final").textContent = `El valor final a pagar es de: $${total}`;
}

// Limpia el carrito del localStorage y reinicia la tabla y el total.
function limpiarCarrito() 
{
    let carrito = obtenerCarrito();

    // si está vacío, aviso (ESTO LO AGREGUE COMO PLUS)
    if (carrito.length === 0) {
        alert("El carrito ya está vacío");
        return;
    }
    // si tiene algo lo vacio del local storage
    localStorage.removeItem("carrito");
    let tabla = document.getElementById("tabla-carrito");
     // actualiza para y deja solo el encabezado
    tabla.innerHTML = `
        <tr class="fila-header-carrito">
            <td class="celda-header-tabla-carrito">Nombre del producto</td>
            <td class="celda-header-tabla-carrito">Cantidad</td>
            <td class="celda-header-tabla-carrito">Precio unitario</td>
        </tr>
    `;
    document.getElementById("valor-final").textContent =
        "El valor final a pagar es de: $0";

    alert("Carrito limpiado correctamente");
}

// Asociar evento al botón cuando la página carga
window.addEventListener("DOMContentLoaded", () =>
{
    cargarProductosCarrito();
    document.querySelector(".btn-limpiar-carrito").addEventListener("click", limpiarCarrito);
});