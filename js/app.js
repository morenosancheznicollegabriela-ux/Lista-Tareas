// 1. Seleccionar los elementos del HTML

const formulario = document.querySelector("#formulario");
const entradaTarea = document.querySelector("#entradaTarea");
const listaTareas = document.querySelector("#listaTareas");

const total = document.querySelector("#total");
const completadas = document.querySelector("#completadas");
const pendientes = document.querySelector("#pendientes");

const barraProgreso = document.querySelector("#barraProgreso");
const porcentaje = document.querySelector("#porcentaje");

const mensajeError = document.querySelector("#mensajeError");
const mensajeVacio = document.querySelector("#mensajeVacio");

// 2. Función para agregar una tarea

function agregarTarea(texto) {

    const nuevaTarea = document.createElement("li");

    const textoTarea = document.createElement("span");
    textoTarea.textContent = texto;

    const botones = document.createElement("div");
    botones.classList.add("botones");

    const botonCompletar = document.createElement("button");
    botonCompletar.textContent = "Completar";
    botonCompletar.classList.add("btn-completar");
    botonCompletar.dataset.accion = "completar";

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.classList.add("btn-eliminar");
    botonEliminar.dataset.accion = "eliminar";

    botones.append(botonCompletar, botonEliminar);

    nuevaTarea.append(textoTarea, botones);

    listaTareas.append(nuevaTarea);

    actualizarProgreso();
}

// 3. Evento para agregar tareas

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const texto = entradaTarea.value.trim();

    if (texto === "") {
        mensajeError.textContent = "Por favor, escribe una tarea.";
        return;
    }

    agregarTarea(texto);

    entradaTarea.value = "";
    mensajeError.textContent = "";

});

// 4. Delegación de eventos para completar y eliminar

listaTareas.addEventListener("click", function(event) {

    const boton = event.target.closest("button");

    if (!boton || boton.disabled) {
        return;
    }

    const tarea = boton.closest("li");

    if (boton.dataset.accion === "completar") {

        tarea.classList.add("completada");

        boton.disabled = true;

        boton.textContent = "Completada";

    }

    if (boton.dataset.accion === "eliminar") {

        tarea.remove();

    }

    actualizarProgreso();

});

// 5. Función para actualizar los contadores y el progreso

function actualizarProgreso() {

    const todasLasTareas = listaTareas.querySelectorAll("li");

    const cantidadTotal = todasLasTareas.length;

    const cantidadCompletadas =
        listaTareas.querySelectorAll("li.completada").length;

    const cantidadPendientes =
        cantidadTotal - cantidadCompletadas;

    let avance = 0;

    if (cantidadTotal > 0) {
        avance = Math.round(
            (cantidadCompletadas / cantidadTotal) * 100
        );
    }

    total.textContent = cantidadTotal;

    completadas.textContent = cantidadCompletadas;

    pendientes.textContent = cantidadPendientes;

    porcentaje.textContent = avance + " % completado";

    barraProgreso.style.width = avance + "%";

    mensajeVacio.hidden = cantidadTotal !== 0;

}
