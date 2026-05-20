//--- Funcion que obtiene el carrito del LocalStorage, lo parsea a un array y lo retorna ---//
function obtenerCarrito() 
{   // devuelve la lista guardada del localstorage pero si no hay nada devuelve una lista vacia
    return JSON.parse(localStorage.getItem("carrito")) || [];
}

//--- Funcion que guarda el carrito recibido al LocalStorage, previamente transformado a string ---//
function guardarCarrito(carrito) 
{
    
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

//  Agrega un producto al carrito o incrementa su cantidad si ya existe.
function sumarAlCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;

    let carrito = obtenerCarrito();

    // subo al li del producto
    let productoHTML = elementoClickeado.parentElement;
    // busco el nombre del producto
    let nombreProducto = productoHTML.querySelector(".nombre-producto").textContent;
    // busco precio
    let precioProducto = productoHTML.querySelector(".precio-producto").textContent;
    // busco si existe
    let productoExiste = carrito.find(producto => producto.nombre === nombreProducto);
    if (productoExiste){
        // le sumo cantidad si existe
        productoExiste.cantidad++;
    }
    else{
        // lo agrego si no existe y le pongo cantidad 1
        carrito.push(
            {
                nombre: nombreProducto,
                precio: precioProducto,
                cantidad: 1
            }
        )
    }
    // actualizo al carrito guardandolo
    guardarCarrito(carrito);
    alert(`Un/una: ${nombreProducto} fue agregado al carrito`);
    console.log(carrito);
}   
//  Reduce la cantidad de un producto o lo elimina si llega a 0
function restarDelCarrito(e) 
{
    //--- Obtengo la referencia al elemento clickeado desde en base al evento (Propiedad exclusivamente de todos los Events) ---//
    let elementoClickeado = e.target;
    let productoHTML = elementoClickeado.parentElement; // es el padre directo li
    let nombreProducto = productoHTML.querySelector(".nombre-producto").textContent;
    let carrito = obtenerCarrito();
    // busco si el producto existe en el carrito
    let productoExiste = carrito.find(producto => producto.nombre === nombreProducto);
    // si esta vacio
    if(carrito.length === 0){
        alert("No hay ningún producto guardado en el carrito");
        return;
    }
    // si producto no existe
    if (!productoExiste)
    {
        alert(`No hay más ${nombreProducto} en el carrito`);
        return;
    }
    // si existe y tiene cantidad mayor a 1 le resto 1
    if (productoExiste.cantidad > 1){
        productoExiste.cantidad -= 1;
        alert(`Un/una: ${productoExiste.nombre} fue eliminado del carrito`);
    }
    
    // si existe pero es solo 1 lo elimino
    else if(productoExiste.cantidad === 1){
        const indice = carrito.findIndex(elem => elem.nombre === nombreProducto);
        carrito.splice(indice, 1);
        alert(`No hay más ${productoExiste.nombre} en el carrito`);
    }
        // lo actualizo guardandolo
    guardarCarrito(carrito);
    console.log(carrito);
}

//--- [EVENTOS] Asociacion del evento "click" a los botones "+" y "-" con la funcion manejadora del evento ---//
window.addEventListener("DOMContentLoaded", () => 
{
    const botonesSumar = document.querySelectorAll(".btn-sumar-a-carrito");
    const botonesRestar = document.querySelectorAll(".btn-restar-a-carrito");

    botonesSumar.forEach(btn => btn.addEventListener("click", sumarAlCarrito));
    botonesRestar.forEach(btn => btn.addEventListener("click", restarDelCarrito));
});
