# TechNova Colombia — GA7-220501096-AA2-EV01
## Codificación de módulos del software

**Evidencia:** GA7-220501096-AA2-EV01  
**Programa:** Análisis y Desarrollo de Software — ADSO  
**Ficha:** 3235896  
**Instructor:** Edicson Niño Arévalo  
**Aprendiz:** Rafael Barrios (rbar-a) — rbar.asc@gmail.com

---

## Stack tecnológico (homologación autorizada)

| Concepto SENA     | Tecnología usada       |
|-------------------|------------------------|
| JDBC              | `mysql2` (Node.js)     |
| Clases Java       | Clases ES6 (JS)        |
| Paquetes Java     | Módulos CommonJS       |
| Servidor          | Express.js             |

---

## Estructura del proyecto

```
tecnova-crud/
├── src/
│   ├── config/
│   │   └── database.js          # Conexión MySQL (≡ JDBC)
│   ├── models/
│   │   └── ProductoModel.js     # CRUD — PascalCase
│   ├── controllers/
│   │   └── productoController.js # Lógica — camelCase
│   ├── routes/
│   │   └── productoRoutes.js    # Endpoints REST
│   └── app.js                   # Punto de entrada
├── public/
│   └── index.html               # Interfaz web CRUD
├── sql/
│   └── tecnova_db.sql           # Script BD con datos de prueba
├── .env.example                 # Variables de entorno
├── .gitignore
└── package.json
```

---

## Estándares de codificación aplicados

- **Variables y métodos:** camelCase → `obtenerProductos`, `crearProducto`
- **Clases:** PascalCase → `ProductoModel`
- **Módulos/paquetes:** minúsculas → `config`, `models`, `controllers`, `routes`
- **Constantes de entorno:** UPPER_SNAKE_CASE → `DB_HOST`, `DB_USER`

---

## Instalación y ejecución

### 1. Clonar el repositorio
```bash
git clone https://github.com/rbar-a/tecnova-crud-ev01.git
cd tecnova-crud-ev01
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
```bash
cp .env.example .env
# Editar .env con tus credenciales de MySQL
```

### 4. Crear la base de datos
```bash
mysql -u root -p < sql/tecnova_db.sql
```

### 5. Iniciar la aplicación
```bash
npm start
```

Abrir: http://localhost:3000

---

## Endpoints API (CRUD completo)

| Método | Endpoint               | Operación |
|--------|------------------------|-----------|
| GET    | /api/productos         | Leer todos |
| GET    | /api/productos/:id     | Leer uno  |
| POST   | /api/productos         | Crear     |
| PUT    | /api/productos/:id     | Actualizar|
| DELETE | /api/productos/:id     | Eliminar  |

---

## Repositorio GitHub

https://github.com/rbar-a/tecnova-crud-ev01
