function validarDatos(body) {
  const { descripcion } = body;

  if (!descripcion || descripcion.trim() === '') {
    return {
      valido: false,
      error: 'La descripcion es requerida'
    };
  }

  if (descripcion.trim().length > 100) {
    return {
      valido: false,
      error: 'La descripcion no puede superar los 100 caracteres'
    };
  }

  return { valido: true };
}

function prepararItem(body) {
  return {
    descripcion: body.descripcion.trim().toLowerCase()
  };
}

module.exports = {
  validarDatos,
  prepararItem
};
