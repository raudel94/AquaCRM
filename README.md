# AquaCRM 💧

Sistema CRM para gestión de ventas de sistemas de tratamiento de agua.

## 🚀 Características

- ✅ **Autenticación segura** con JWT tokens
- ✅ **Roles de usuario:** Admin y Vendedor
- ✅ **Gestión de clientes** completa (CRUD)
- ✅ **Dashboard** con estadísticas de ventas
- ✅ **Seguridad por roles:** cada vendedor solo ve sus clientes
- ✅ **Interfaz moderna** y responsive

## 📋 Requisitos

- Node.js 18 o superior
- npm 9 o superior

## 🛠️ Instalación

1. **Instalar dependencias raíz:**
```bash
npm install
```

2. **Instalar dependencias del servidor:**
```bash
cd server
npm install
cd ..
```

3. **Instalar dependencias del cliente:**
```bash
cd client
npm install
cd ..
```

O usa el script combinado:
```bash
npm run install:all
```

## ▶️ Ejecutar la aplicación

**Ejecutar ambos (frontend + backend):**
```bash
npm run dev
```

**Solo backend (puerto 3001):**
```bash
npm run server
```

**Solo frontend (puerto 5173):**
```bash
npm run client
```

## 🔐 Credenciales de prueba

| Rol | Email | Contraseña |
|-----|-------|------------|
| Admin | admin@aquacrm.com | admin123 |

## 📁 Estructura del proyecto

```
AquaCRM/
├── client/                 # Frontend React + Vite
│   ├── src/
│   │   ├── components/     # Componentes reutilizables
│   │   ├── context/        # Contextos (Auth)
│   │   ├── pages/          # Páginas de la app
│   │   └── services/       # API client
│   └── package.json
├── server/                 # Backend Node.js + Express
│   ├── middleware/         # Middlewares (auth)
│   ├── routes/             # Rutas API
│   ├── database.js         # Configuración SQLite
│   ├── index.js            # Entry point
│   └── package.json
└── package.json            # Scripts raíz
```

## 🔌 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/me` - Obtener usuario actual
- `GET /api/auth/vendedores` - Listar vendedores (admin)

### Clientes
- `GET /api/clientes` - Listar clientes
- `GET /api/clientes/:id` - Obtener cliente
- `POST /api/clientes` - Crear cliente
- `PUT /api/clientes/:id` - Actualizar cliente
- `DELETE /api/clientes/:id` - Eliminar cliente (admin)
- `GET /api/clientes/stats/dashboard` - Estadísticas

## 📱 Capturas

La aplicación incluye:
- Login/Registro responsive
- Dashboard con métricas
- Lista de clientes con búsqueda
- Formulario completo de cliente
- Sidebar navegación

## 🔮 Mejoras futuras

- [ ] Reportes de comisiones
- [ ] Generación de contratos PDF
- [ ] Notificaciones push
- [ ] Integración con WhatsApp
- [ ] Exportar datos a Excel

---

Desarrollado para AquaCRM © 2026
