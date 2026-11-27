
const CLAVE_CARRITO = "carritoMeepleStore";

function obtenerCarrito() {

    const datosGuardados = localStorage.getItem(CLAVE_CARRITO);

    if (datosGuardados) {
        try {
            const datos = JSON.parse(datosGuardados);

            if (Array.isArray(datos)) {
                return datos;
            }
        } catch (error) {
            console.error("Error al leer el carrito:", error);
        }
    }

    return [];
}


function guardarCarrito(carrito) {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {

    const carrito = obtenerCarrito();

    const productoExistente = carrito.find(
        item => String(item.id) === String(producto.id)
    );

    if (productoExistente) {

        productoExistente.cantidad++;

    } else {

        carrito.push({
            id: String(producto.id),
            nombre: producto.nombre,
            categoria: producto.categoria,
            precio: Number(producto.precio),
            imagen: producto.imagen,
            cantidad: 1
        });

    }

    guardarCarrito(carrito);
    actualizarContador();

    alert(producto.nombre + " agregado al carrito");
}


function actualizarContador() {

    const carrito = obtenerCarrito();

    let totalProductos = 0;

    for (const producto of carrito) {
        totalProductos += producto.cantidad;
    }

    const contador = document.getElementById("contador-carrito");

    if (contador) {
        contador.textContent = totalProductos;
    }
}


function mostrarCarrito() {

    const contenedor = document.getElementById("lista-carrito");

    if (!contenedor) {
        return;
    }

    const carrito = obtenerCarrito();

    let tarjetas = "";
    let subtotal = 0;
    let cantidadTotal = 0;

    if (carrito.length === 0) {

        tarjetas = `
            <div class="carrito-vacio">
                <h3>Tu carrito está vacío</h3>
                <p>
                    Todavía no agregaste ningún juego.
                    ¡Explorá nuestra tienda!
                </p>
                <a href="tienda.html" class="btn-primary">
                    Explorar juegos
                </a>
            </div>
        `;

    } else {

        for (const producto of carrito) {

            const subtotalProducto =
                producto.precio * producto.cantidad;

            subtotal += subtotalProducto;
            cantidadTotal += producto.cantidad;

            tarjetas += `
                <article class="carrito-item">

                    <img src="${producto.imagen}"
                         alt="Caja del juego ${producto.nombre}">

                    <div class="carrito-item-info">

                        <h3>${producto.nombre}</h3>

                        <p class="carrito-categoria">
                            ${producto.categoria}
                        </p>

                        <p>
                            Precio unitario:
                            $${producto.precio.toLocaleString("es-AR")}
                        </p>

                        <div class="carrito-cantidad">

                            <button type="button"
                                    data-accion="restar"
                                    data-id="${producto.id}"
                                    aria-label="Restar una unidad de ${producto.nombre}">
                                -
                            </button>

                            <span>${producto.cantidad}</span>

                            <button type="button"
                                    data-accion="sumar"
                                    data-id="${producto.id}"
                                    aria-label="Sumar una unidad de ${producto.nombre}">
                                +
                            </button>

                        </div>

                        <p class="carrito-precio">
                            $${subtotalProducto.toLocaleString("es-AR")}
                        </p>

                        <button type="button"
                                class="btn-eliminar"
                                data-accion="eliminar"
                                data-id="${producto.id}">
                            Eliminar producto
                        </button>

                    </div>

                </article>
            `;
        }
    }

    contenedor.innerHTML = tarjetas;

    document.getElementById("cantidad-total").textContent =
        cantidadTotal;

    document.getElementById("subtotal-carrito").textContent =
        "$" + subtotal.toLocaleString("es-AR");

    document.getElementById("total-carrito").textContent =
        "$" + subtotal.toLocaleString("es-AR");

    const botonFinalizar = document.getElementById("btn-finalizar-compra");

    if (botonFinalizar) {
        botonFinalizar.disabled = carrito.length === 0;
    }
        
    actualizarContador();
}


function modificarCantidad(id, cambio) {

    const carrito = obtenerCarrito();

    const producto = carrito.find(
        item => String(item.id) === String(id)
    );

    if (producto) {

        producto.cantidad += cambio;

        if (producto.cantidad <= 0) {

            const nuevoCarrito = carrito.filter(
                item => String(item.id) !== String(id)
            );

            guardarCarrito(nuevoCarrito);

        } else {

            guardarCarrito(carrito);

        }

        mostrarCarrito();
    }
}


function eliminarDelCarrito(id) {

    const carrito = obtenerCarrito();

    const nuevoCarrito = carrito.filter(
        item => String(item.id) !== String(id)
    );

    guardarCarrito(nuevoCarrito);
    mostrarCarrito();
}

function finalizarCompra() {

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    let total = 0;

    for (const producto of carrito) {
        total += producto.precio * producto.cantidad;
    }

    const mensaje = "¿Confirmar compra de $" +
        total.toLocaleString("es-AR") + "?\n\n" +
        "Esta es una compra de demostración.";

    const confirmacion = confirm(mensaje);

    if (confirmacion) {

        guardarCarrito([]);

        mostrarCarrito();
        actualizarContador();

        alert("¡Compra simulada realizada con éxito!");

    }

}

document.addEventListener("DOMContentLoaded", function() {

    actualizarContador();
    mostrarCarrito();

    const botonFinalizar = document.getElementById("btn-finalizar-compra");

    if (botonFinalizar) {

    botonFinalizar.addEventListener("click", finalizarCompra);

    }

    const contenedor = document.getElementById("lista-carrito");

    if (contenedor) {

        contenedor.addEventListener("click", function(evento) {

            const boton = evento.target.closest("button[data-accion]");

            if (!boton) {
                return;
            }

            const accion = boton.dataset.accion;
            const id = boton.dataset.id;

            if (accion === "sumar") {
                modificarCantidad(id, 1);
            }

            if (accion === "restar") {
                modificarCantidad(id, -1);
            }

            if (accion === "eliminar") {
                eliminarDelCarrito(id);
            }

        });

    }

});
