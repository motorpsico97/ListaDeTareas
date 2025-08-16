// ----- VARIABLES -----
let tareas = [];

// Cargar del localStorage si hay algo
if (localStorage.getItem("tareas")) {
    tareas = JSON.parse(localStorage.getItem("tareas"));
}

// ----- FUNCIONES -----
function guardarLocal() {
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

function agregarTarea() {
    let input = document.getElementById("inputTarea");
    let nombre = input.value.trim();

    if (nombre) {
        // ----- OBJETO -----
        let tarea = {
            id: tareas.length + 1,
            nombre: nombre,
            completada: false
        };
        tareas.push(tarea);
        guardarLocal();
        mostrarTareas();
        input.value = ""; // limpiar input
    }
}

function mostrarTareas() {
    let lista = document.getElementById("lista");
    lista.innerHTML = "";

    // ----- CICLO -----
    for (let i = 0; i < tareas.length; i++) {
        let item = document.createElement("li");
        item.textContent = `${tareas[i].id}. ${tareas[i].nombre}`;

        if (tareas[i].completada) {
            item.classList.add("completada");
        }

        // Marcar como completada al hacer click
        item.onclick = function () {
            tareas[i].completada = !tareas[i].completada;
            guardarLocal();
            mostrarTareas();
        };
        lista.appendChild(item);
    }
}

function borrarTareas() {
    if (confirm("¿Seguro que quieres borrar todas las tareas?")) {
        tareas = [];
        guardarLocal();
        mostrarTareas();
    }
}

// Mostrar al inicio
mostrarTareas();