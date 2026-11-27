
const formulario = document.getElementById("form-contacto");

formulario.addEventListener("submit", function(evento) {

    let formularioValido = true;

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    const errorNombre = document.getElementById("error-nombre");
    const errorEmail = document.getElementById("error-email");
    const errorMensaje = document.getElementById("error-mensaje");

    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorMensaje.textContent = "";

    if (nombre.length < 2) {

        errorNombre.textContent =
            "El nombre debe tener al menos 2 caracteres.";

        formularioValido = false;
    }

    const expresionEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!expresionEmail.test(email)) {

        errorEmail.textContent =
            "Ingresá un correo electrónico válido.";

        formularioValido = false;
    }

    if (mensaje.length < 10) {

        errorMensaje.textContent =
            "El mensaje debe tener al menos 10 caracteres.";

        formularioValido = false;
    }

    if (!formularioValido) {

        evento.preventDefault();

    }

});
