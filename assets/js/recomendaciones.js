// Página de recomendaciones: juegos marcados como "recomendado" en el panel

const contenedor = document.getElementById("juegos");

fetch("data/juegos.json")
    .then(res => res.json())
    .then(juegos => {
        const recomendados = juegos.filter(j => j.recomendado);
        crearTarjetas(contenedor, recomendados, "Todavía no hay recomendaciones.");
    });
