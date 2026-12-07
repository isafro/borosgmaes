// Panel: crear, editar y eliminar juegos (necesita "npm start")

const formulario = document.getElementById("formulario");
const tituloForm = document.getElementById("titulo-form");
const campoId = document.getElementById("juego-id");
const mensaje = document.getElementById("mensaje");
const botonCancelar = document.getElementById("cancelar");
const lista = document.getElementById("lista");
const ayudaPortada = document.getElementById("ayuda-portada");
const ayudaCapturas = document.getElementById("ayuda-capturas");

let juegos = [];

function mostrarMensaje(texto, esError) {
    mensaje.textContent = texto;
    mensaje.className = esError ? "error" : "ok";
}

function prepararNuevo() {
    formulario.reset();
    campoId.value = "";
    tituloForm.textContent = "Nuevo juego";
    botonCancelar.hidden = true;
    formulario.portada.required = true;
    ayudaPortada.textContent = "*";
    ayudaCapturas.textContent = "";
}

function prepararEdicion(juego) {
    formulario.reset();
    campoId.value = juego.id;
    tituloForm.textContent = "Editando: " + juego.titulo;
    botonCancelar.hidden = false;

    formulario.titulo.value = juego.titulo;
    formulario.categoria.value = juego.categoria;
    formulario.descripcion.value = juego.descripcion;
    formulario.generos.value = (juego.generos || []).join(", ");
    formulario.pdf.value = juego.pdf;
    formulario.extensiones.value = (juego.extensiones || []).map(e => e.nombre + " | " + e.url).join("\n");
    formulario.recomendado.checked = !!juego.recomendado;

    formulario.portada.required = false;
    ayudaPortada.textContent = "(vacío = conservar la actual)";
    ayudaCapturas.textContent = "(vacío = conservar las actuales)";

    mostrarMensaje("", false);
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function dibujarLista() {

    if (juegos.length === 0) {
        lista.innerHTML = `<p class="sin-resultados">Todavía no hay juegos.</p>`;
        return;
    }

    lista.innerHTML = juegos.map(j => `
        <div class="fila-juego">
            <img src="${esc(j.imagen)}" alt="">
            <div class="fila-datos">
                <strong>${esc(j.titulo)}</strong>
                <small>${esc(j.categoria)}${j.recomendado ? " · ⭐ Recomendado" : ""}</small>
            </div>
            <button type="button" data-editar="${j.id}">Editar</button>
            <button type="button" data-borrar="${j.id}" class="peligro">Eliminar</button>
        </div>
    `).join("");
}

async function cargarJuegos() {
    const res = await fetch("/api/juegos");
    juegos = await res.json();
    dibujarLista();
}

formulario.addEventListener("submit", async evento => {

    evento.preventDefault();

    const editando = campoId.value !== "";
    const url = editando ? "/api/juegos/" + campoId.value : "/api/juegos";

    try {
        const res = await fetch(url, {
            method: editando ? "PUT" : "POST",
            body: new FormData(formulario)
        });

        const datos = await res.json();

        if (!res.ok) {
            mostrarMensaje(datos.error, true);
            return;
        }

        prepararNuevo();
        mostrarMensaje("Guardado ✓", false);
        cargarJuegos();

    } catch (error) {
        mostrarMensaje("No se pudo conectar. ¿Está corriendo npm start?", true);
    }

});

lista.addEventListener("click", async evento => {

    const idEditar = evento.target.dataset.editar;
    const idBorrar = evento.target.dataset.borrar;

    if (idEditar) {
        prepararEdicion(juegos.find(j => j.id == idEditar));
    }

    if (idBorrar) {
        const juego = juegos.find(j => j.id == idBorrar);

        if (confirm("¿Eliminar \"" + juego.titulo + "\"? Esto no se puede deshacer.")) {
            await fetch("/api/juegos/" + idBorrar, { method: "DELETE" });
            prepararNuevo();
            cargarJuegos();
        }
    }

});

botonCancelar.addEventListener("click", () => {
    prepararNuevo();
    mostrarMensaje("", false);
});

prepararNuevo();
cargarJuegos();
