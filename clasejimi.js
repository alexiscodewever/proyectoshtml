document.getElementById("miFormulario").addEventListener("submit", function(event) {

    event.preventDefault(); // Evitar enviar el formulario

    let nombre = document.getElementById("nombre").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let mensaje = document.getElementById("mensaje");

    // Validación del nombre
    if (nombre === "") {
        mensaje.textContent = "El nombre no puede estar vacío.";
        mensaje.style.color = "red";
        return;
    }

    // Validación del correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
        mensaje.textContent = "El correo electrónico no es válido.";
        mensaje.style.color = "red";
        return;
    }

    // Validación de contraseña
    if (password.length < 6) {
        mensaje.textContent = "La contraseña debe tener al menos 6 caracteres.";
        mensaje.style.color = "red";
        return;
    }
    //validacion de edad
    if (isNaN(edad) || edad < 18) {
        mensaje.textContent = "debes ser mayor de edad para registrarte.";
        mensaje.style.color = "blue";
        retur;
    }

    mensaje.textContent = "Formulario enviado correctamente.";
    mensaje.style.color = "green";

});