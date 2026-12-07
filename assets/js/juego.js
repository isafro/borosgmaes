// Página de cada juego (pages/juego.html?id=...)

const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");

const detalle = document.getElementById("detalle");

fetch("../data/juegos.json")
    .then(res => res.json())
    .then(juegos => {

        const juego = juegos.find(j => j.id == id);

        if (!juego) {
            detalle.innerHTML = "<h2>Juego no encontrado.</h2>";
            return;
        }

        document.title = juego.titulo + " · BorosGamesPDF";

        const generos = (juego.generos || []).length > 0
            ? `<div class="generos">
                   ${juego.generos.map(g => `<span>${esc(g)}</span>`).join("")}
               </div>`
            : "";

        const capturas = (juego.capturas || []).length > 0
            ? `<div class="seccion">
                   <h3>Vista previa</h3>
                   <div class="galeria">
                       ${juego.capturas.map(src => `<img src="../${esc(src)}" alt="Captura de ${esc(juego.titulo)}">`).join("")}
                   </div>
               </div>`
            : "";

        const extensiones = (juego.extensiones || []).length > 0
            ? `<div class="seccion">
                   <h3>Extensiones</h3>
                   <ul class="lista-extensiones">
                       ${juego.extensiones.map(e => `
                           <li>
                               <span>${esc(e.nombre)}</span>
                               <a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">Ver enlace ↗</a>
                           </li>
                       `).join("")}
                   </ul>
               </div>`
            : "";

        detalle.innerHTML = `

        <div class="detalle-juego">

            <div class="portada">
                <img src="../${esc(juego.imagen)}" alt="${esc(juego.titulo)}">
            </div>

            <div class="info">

                <span class="tag-categoria">${esc(juego.categoria)}</span>

                <h1>${esc(juego.titulo)}</h1>

                <p>${esc(juego.descripcion)}</p>

                ${generos}

                <a href="${esc(juego.pdf)}" target="_blank" rel="noopener noreferrer" class="btn-descarga">
                    <span class="parte-icono">📥</span>
                    <span class="parte-texto">Descargar PDF</span>
                </a>

            </div>

        </div>

        ${capturas}

        ${extensiones}

        `;

    });
