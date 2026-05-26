const express = require('express');
const cors = require('cors');

const tareasRoutes = require('./routes/tareasRoutes');
const { loggerMiddleware } = require('./middlewares/loggerMiddleware');

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(loggerMiddleware);

// Rutas
app.use('/tareas', tareasRoutes);

// Ruta principal
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Middleware de errores
app.use((err, req, res, next) => {
    console.error(err.stack);

    res.status(500).json({
        ok: false,
        mensaje: 'Error interno del servidor'
    });
});

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});