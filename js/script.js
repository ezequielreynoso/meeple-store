
const URL_API = "https://6b0885df58419b87a439a99e.mockapi.io/productos";

let catalogoActual = [];


function mostrarProductos(lista, idContenedor) {

    const contenedor = document.getElementById(idContenedor);

    if (contenedor) {

        let tarjetas = "";

        for (const producto of lista) {

            tarjetas += `
                <article class="producto-card">

                    <img src="${producto.imagen}"
                         alt="Caja del juego ${producto.nombre}">

                    <div class="producto-info">

                        <span class="producto-categoria">
                            ${producto.categoria}
                        </span>

                        <h3>${producto.nombre}</h3>

                        <p>${producto.descripcion}</p>

                        <p class="producto-precio">
                            $${Number(producto.precio).toLocaleString("es-AR")}
                        </p>

                        <button
                            type="button"
                            class="btn-producto"
                            data-id="${producto.id}">
                            Agregar al carrito
                        </button>

                    </div>

                </article>
            `;
        }

        contenedor.innerHTML = tarjetas;
    }
}


async function cargarProductos() {

    try {

        const respuesta = await fetch(URL_API);

        if (!respuesta.ok) {
            throw new Error("Error al consultar la API");
        }

        const productosAPI = await respuesta.json();

        if (!Array.isArray(productosAPI) || productosAPI.length === 0) {
            throw new Error("La API no devolvió productos válidos");
        }

        catalogoActual = productosAPI;

        mostrarProductos(
            productosAPI.slice(0, 3),
            "productos-destacados-lista"
        );

        mostrarProductos(
            productosAPI,
            "productos-tienda-lista"
        );

    } catch (error) {

        console.error("No se pudieron cargar los productos:", error);

        catalogoActual = productos;

        mostrarProductos(
            productos.slice(0, 3),
            "productos-destacados-lista"
        );

        mostrarProductos(
            productos,
            "productos-tienda-lista"
        );

    }

}

document.addEventListener("click", function(evento) {

    if (evento.target.classList.contains("btn-producto")) {

        const idProducto = evento.target.dataset.id;

        const productoSeleccionado = catalogoActual.find(
            producto => String(producto.id) === String(idProducto)
        );

        if (productoSeleccionado) {
            agregarAlCarrito(productoSeleccionado);
        }

    }

});

cargarProductos();
