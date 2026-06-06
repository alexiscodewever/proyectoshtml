//click en boton
document.getElementByld("miBoton").addEventListener("click",function() {
document.getElementByld("mensaje").textcontent=
"has hecho click en el boton";

});

//presiona cualquier tecla
    document.addEventListener("keydown", function(event) {
    document.getElementByld("tecla").textcontent =
    "tecla presionada";

});
// Desplazamiento scroll
window.addEventListener("scroll", function() {
    document.body.style.backgroundcolor =
    window.scrollY > 200 ? "lightblu" : "white";
});
