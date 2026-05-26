const {
  validarDatos,
  prepararItem
} = require('../services/tareaService');

let tareas = [
  {
    id: 1,
    descripcion: 'aprender node.js y express',
    completada: false
  },
  {
    id: 2,
    descripcion: 'integrar backend con maqueta',
    completada: false
  },
  {
    id: 3,
    descripcion: 'probar endpoints con postman',
    completada: true
  }
];

let nextId = 4;

function obtenerTareas(req, res) {
  const { nombre } = req.query;

  let resultados = tareas;

  if (nombre && nombre.trim() !== '') {
    const busqueda = nombre.trim().toLowerCase();

    resultados = tareas.filter(tarea =>
      tarea.descripcion.toLowerCase().includes(busqueda)
    );
  }

  res.status(200).json({
    ok: true,
    total: resultados.length,
    items: resultados
  });
}

function crearTarea(req, res) {
  const validacion = validarDatos(req.body);

  if (!validacion.valido) {
    return res.status(400).json({
      ok: false,
      error: validacion.error
    });
  }

  const datosSeguros = prepararItem(req.body);

  const nuevaTarea = {
    id: nextId++,
    descripcion: datosSeguros.descripcion,
    completada: false
  };

  tareas.push(nuevaTarea);

  res.status(201).json({
    ok: true,
    mensaje: 'Tarea creada correctamente',
    item: nuevaTarea
  });
}

function completarTarea(req, res) {
  const id = parseInt(req.params.id);

  const tarea = tareas.find(t => t.id === id);

  if (!tarea) {
    return res.status(404).json({
      ok: false,
      mensaje: 'Tarea no encontrada'
    });
  }

  tarea.completada = true;

  res.status(200).json({
    ok: true,
    mensaje: 'Tarea completada',
    item: tarea
  });
}

function eliminarTarea(req, res) {
  const id = parseInt(req.params.id);

  const indice = tareas.findIndex(t => t.id === id);

  if (indice === -1) {
    return res.status(404).json({
      ok: false,
      mensaje: 'Tarea no encontrada'
    });
  }

  const tareaEliminada = tareas[indice];

  tareas.splice(indice, 1);

  res.status(200).json({
    ok: true,
    mensaje: 'Tarea eliminada',
    item: tareaEliminada
  });
}

module.exports = {
  obtenerTareas,
  crearTarea,
  completarTarea,
  eliminarTarea
};
