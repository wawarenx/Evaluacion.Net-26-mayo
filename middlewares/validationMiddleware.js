function validarTarea(req, res, next) {

    const { descripcion } = req.body;

    // Validar vacío
    if (!descripcion || descripcion.trim() === '') {

        return res.status(400).json({
            ok: false,
            mensaje: 'La descripción no puede estar vacía'
        });
    }

    // Validar longitud
    if (descripcion.trim().length > 100) {

        return res.status(400).json({
            ok: false,
            mensaje: 'La descripción no puede tener más de 100 caracteres'
        });
    }

    next();
}

module.exports = {
    validarTarea
};