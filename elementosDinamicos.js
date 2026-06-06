document.getElementById("agregar").addEventListener("click", function () {

    let texto = document.getElementById("textoElemento").value.trim();
    let lista = document.getElementById("lista");

    if (texto === "") {
        alert("Por favor, escribe algo antes de agregar.");
        return;
    }

    // Crear un nuevo elemento de lista
    let nuevoElemento = document.createElement("li");
    nuevoElemento.textContent = texto;

    // Agregar elemento a la lista
    lista.appendChild(nuevoElemento);

    // Limpiar el campo de entrada
    document.getElementById("textoElemento").value = "";
});