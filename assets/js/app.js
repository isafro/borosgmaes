// Página de inicio: lista de juegos + buscador

const contenedor = document.getElementById("juegos");
const buscador = document.getElementById("buscador");

let todosLosJuegos = [];

fetch("data/juegos.json")
    .then(res => res.json())
    .then(juegos => {
        todosLosJuegos = juegos;
        crearTarjetas(contenedor, todosLosJuegos, "Todavía no hay juegos.");
    });

buscador.addEventListener("input", () => {

    const texto = buscador.value.trim().toLowerCase();

    const filtrados = todosLosJuegos.filter(juego =>
        juego.titulo.toLowerCase().includes(texto) ||
        juego.descripcion.toLowerCase().includes(texto) ||
        juego.categoria.toLowerCase().includes(texto) ||
        (juego.generos || []).join(" ").toLowerCase().includes(texto)
    );

    crearTarjetas(contenedor, filtrados, "No se encontraron juegos.");

});

// Nota flotante: recordatorio de leer las instrucciones
document.getElementById("cerrar-nota").addEventListener("click", () => {
    document.getElementById("nota-nube").style.display = "none";
});
