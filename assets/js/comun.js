// Funciones compartidas por varias páginas

// Evita que un texto con símbolos (&, <, ") rompa el HTML
function esc(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
}

// Dibuja las tarjetas de juegos dentro de un contenedor (páginas de la raíz)
function crearTarjetas(contenedor, lista, mensajeVacio) {

    contenedor.innerHTML = "";

    if (lista.length === 0) {
        contenedor.innerHTML = `<p class="sin-resultados">${mensajeVacio}</p>`;
        return;
    }

    lista.forEach(juego => {

        const tarjeta = document.createElement("div");
        tarjeta.classList.add("card");

        tarjeta.innerHTML = `
            <img src="${esc(juego.imagen)}" alt="${esc(juego.titulo)}">

            <div class="card-info">
                <h2>${esc(juego.titulo)}</h2>
                <a href="pages/juego.html?id=${juego.id}">Ver más</a>
            </div>
        `;

        contenedor.appendChild(tarjeta);

    });
}
