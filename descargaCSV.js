document.getElementById("descargar").addEventListener("click", () => {

    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;
    const ciudad = document.getElementById("ciudad").value;

    if (!nombre || !edad || !ciudad) {
        alert("Por favor, completa todos los campos");
        return;
    }

    // Generar contenido CSV
    const encabezados = "Nombre,Edad,Ciudad\n";
    const datos = `${nombre},${edad},${ciudad}\n`;
    const contenidoCSV = encabezados + datos;

    // Crear archivo CSV
    const blob = new Blob([contenidoCSV], {
        type: "text/csv"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "datos1.csv";

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    URL.revokeObjectURL(url);
});