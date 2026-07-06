# 🛒 TiendaOnline - Taller Práctico de React

Aplicación web de tienda online desarrollada en React con autenticación, carrito de compras, gestión de pedidos y panel de administración.

## 📋 Requisitos del Taller

- ✅ Autenticación y registro de usuarios
- ✅ Roles: Cliente y Administrador
- ✅ Catálogo de productos con búsqueda
- ✅ Carrito de compras
- ✅ Realizar pedidos
- ✅ Historial de pedidos
- ✅ Panel de administración
- ✅ Aprobar/Rechazar pedidos
- ✅ Rutas protegidas
- ✅ Responsive Design
- ✅ Context API para estado global
- ✅ Persistencia en localStorage

## 🚀 Tecnologías

- **Frontend:** React 19 + Vite
- **Backend:** JSON Server + Node.js/Express
- **Estado:** Context API (Auth, Cart, Order)
- **Navegación:** React Router DOM
- **HTTP Client:** Axios
- **Estilos:** CSS personalizado (responsive)

## 📦 Instalación y Ejecución

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd tienda-online
```

### 2. Iniciar el Backend (API)

```bash
cd backend
npm install
npm start
```

El servidor API se iniciará en `http://localhost:5000`

### 3. Iniciar el Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

## 🔑 Credenciales de Prueba

### Administrador
- **Email:** admin@tienda.com
- **Contraseña:** admin123

### Cliente (registrarse)
- Puedes crear una cuenta nueva desde el formulario de registro

## 📁 Estructura del Proyecto

```
tienda-online/
├── backend/
│   ├── server.js          # Servidor con rutas personalizadas
│   ├── db.json            # Base de datos JSON
│   └── package.json
├── frontend/
│   └── src/
│       ├── api/           # Cliente Axios y endpoints
│       ├── components/
│       │   ├── admin/     # Componentes de administrador
│       │   ├── auth/      # Login y Registro
│       │   ├── client/    # Productos, Carrito, Pedidos
│       │   └── common/    # Navbar, Footer, ProtectedRoute
│       ├── context/       # AuthContext, CartContext, OrderContext
│       ├── pages/         # Páginas de la aplicación
│       ├── styles/        # Estilos globales
│       └── utils/         # Funciones auxiliares
└── README.md
```

## 🛣️ Endpoints de la API

### Autenticación
- `POST /api/auth/register` - Registrar cliente
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register-admin` - Registrar administrador

### Productos
- `GET /api/products` - Obtener productos
- `GET /api/products/:id` - Obtener producto
- `POST /api/products` - Crear producto (admin)
- `PUT /api/products/:id` - Editar producto (admin)
- `DELETE /api/products/:id` - Eliminar producto (admin)

### Pedidos
- `POST /api/orders` - Crear pedido
- `GET /api/orders/user` - Pedidos del usuario
- `GET /api/orders` - Todos los pedidos (admin)
- `GET /api/orders/:id` - Detalle del pedido
- `PUT /api/orders/:id/status` - Cambiar estado (admin)

### Usuarios
- `GET /api/users` - Obtener usuarios (admin)
- `GET /api/users/:id` - Detalle de usuario (admin)

## 🎥 Demo

[Video de demostración pendiente - máximo 5 minutos]

## 🌐 Despliegue (Opcional)

La aplicación puede ser desplegada en:
- **Frontend:** Vercel, Netlify
- **Backend:** Render, Railway, Heroku

---

Desarrollado para el Taller Práctico de React - Desarrollo Web con React