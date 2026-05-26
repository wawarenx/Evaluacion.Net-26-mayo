# Evaluacion Final Unidad 2

Proyecto desarrollado con Node.js + Express para la evaluación final de Programación Web.

---

# Tecnologías utilizadas

- Node.js
- Express
- JavaScript
- HTML5
- CSS3
- Fetch API
- REST API

---

# Instalación

```bash
npm install
```

---

# Ejecución

```bash
npm start
```

Abrir en navegador:

```bash
http://localhost:3000
```

---

# Estructura del proyecto

```bash
proyecto-gestor-tareas/
├── controllers/
├── middlewares/
├── routes/
├── services/
├── public/
├── server.js
├── package.json
└── README.md
```

---

# Endpoints

| Método | Ruta | Descripción | Auth requerida |
|---|---|---|---|
| GET | /tareas | Listar todas las tareas | No |
| GET | /tareas?nombre=texto | Buscar tareas por nombre | No |
| POST | /tareas | Crear tarea | 🔒 API Key |
| PUT | /tareas/:id | Completar tarea | 🔒 API Key |
| DELETE | /tareas/:id | Eliminar tarea | 🔒 API Key |

---

# Seguridad

## API Key

Los endpoints de escritura requieren el siguiente header:

```bash
x-api-key: eval-s12-2024
```

Endpoints protegidos:

- POST /tareas
- PUT /tareas/:id
- DELETE /tareas/:id

Ejemplo en Postman:

```bash
Key: x-api-key
Value: eval-s12-2024
```

Si no se envía correctamente, el servidor responderá con:

```bash
401 Unauthorized
```

---

## HTTPS

HTTPS es una versión segura de HTTP que utiliza cifrado TLS/SSL para proteger la información enviada entre el cliente y el servidor.

Gracias a HTTPS los datos viajan cifrados y no pueden ser leídos fácilmente por terceros o atacantes durante la comunicación.

En producción es obligatorio usar HTTPS para proteger credenciales, tokens, API Keys y datos sensibles de los usuarios.

---

# Funcionalidades implementadas

- CRUD completo
- Middleware de logs
- Middleware de autenticación API Key
- Validaciones backend
- Capa services/
- Filtro con query string
- Frontend integrado con Fetch API
- Manejo de errores HTTP

---

# Commits sugeridos

```bash
git commit -m "feat: agregar capa services"
git commit -m "feat: agregar filtro por query string"
git commit -m "feat: middleware authMiddleware con API key"
git commit -m "docs: actualizar README y seguridad"
```
