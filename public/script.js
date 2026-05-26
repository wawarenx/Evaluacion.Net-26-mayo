const API_URL = 'http://localhost:3000/tareas';

const listaTareas = document.getElementById('listaTareas');
const nuevaTareaInput = document.getElementById('nuevaTarea');
const btnAgregar = document.getElementById('btnAgregar');
const mensajeErrorDiv = document.getElementById('mensajeError');

// Mostrar errores
function mostrarError(mensaje) {

    mensajeErrorDiv.textContent = mensaje;
    mensajeErrorDiv.style.display = 'block';

    setTimeout(() => {
        mensajeErrorDiv.style.display = 'none';
    }, 3000);
}

// GET
async function cargarTareas() {

    try {

        const response = await fetch(API_URL);

        const data = await response.json();

        renderizarTareas(data.items);

    } catch (error) {

        mostrarError('Error al cargar tareas');
    }
}

// Renderizar
function renderizarTareas(tareas) {

    if (!tareas || tareas.length === 0) {

        listaTareas.innerHTML =
            '<li class=\"cargando\">No hay tareas</li>';

        return;
    }

    listaTareas.innerHTML = '';

    tareas.forEach(tarea => {

        const li = document.createElement('li');

        li.className = tarea.completada
            ? 'completada'
            : '';

        li.innerHTML = `
            <span class="texto-tarea">
                ${escapeHTML(tarea.descripcion)}
            </span>

            <div class="acciones">

                ${
                    !tarea.completada
                    ? '<button class="btn-completar">✓ Completar</button>'
                    : ''
                }

                <button class="btn-eliminar">
                    🗑 Eliminar
                </button>

            </div>
        `;

        // Completar
        const btnCompletar =
            li.querySelector('.btn-completar');

        if (btnCompletar) {

            btnCompletar.addEventListener('click', () => {
                completarTarea(tarea.id);
            });
        }

        // Eliminar
        li.querySelector('.btn-eliminar')
            .addEventListener('click', () => {
                eliminarTarea(tarea.id);
            });

        listaTareas.appendChild(li);
    });
}

// POST
async function agregarTarea() {

    const descripcion =
        nuevaTareaInput.value.trim();

    if (!descripcion) {

        mostrarError(
            'La descripción no puede estar vacía'
        );

        return;
    }

    if (descripcion.length > 100) {

        mostrarError(
            'Máximo 100 caracteres'
        );

        return;
    }

    try {

        const response = await fetch(API_URL, {

            method: 'POST',

            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'eval-s12-2024'
            },

            body: JSON.stringify({
                descripcion
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.mensaje);
        }

        nuevaTareaInput.value = '';

        cargarTareas();

    } catch (error) {

        mostrarError(
            'Error al agregar tarea'
        );
    }
}

// PUT
async function completarTarea(id) {

    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: 'PUT',
                headers: {
                    'x-api-key': 'eval-s12-2024'
                }
            }
        );

        if (!response.ok) {

            throw new Error(
                'No se pudo completar'
            );
        }

        cargarTareas();

    } catch (error) {

        mostrarError(
            'Error al completar tarea'
        );
    }
}

// DELETE
async function eliminarTarea(id) {

    const confirmar =
        confirm('¿Eliminar tarea?');

    if (!confirmar) {
        return;
    }

    try {

        const response = await fetch(
            `${API_URL}/${id}`,
            {
                method: 'DELETE',
                headers: {
                    'x-api-key': 'eval-s12-2024'
                }
            }
        );

        if (!response.ok) {

            throw new Error(
                'No se pudo eliminar'
            );
        }

        cargarTareas();

    } catch (error) {

        mostrarError(
            'Error al eliminar tarea'
        );
    }
}

// Evitar XSS
function escapeHTML(str) {

    return str.replace(/[&<>]/g, function(m) {

        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';

        return m;
    });
}

// Eventos
btnAgregar.addEventListener(
    'click',
    agregarTarea
);

nuevaTareaInput.addEventListener(
    'keypress',
    (e) => {

        if (e.key === 'Enter') {
            agregarTarea();
        }
    }
);

// Inicializar
cargarTareas();