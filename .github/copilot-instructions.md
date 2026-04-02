# AquaCRM - Instrucciones del Proyecto

## Descripción
Sistema CRM para gestión de ventas de sistemas de tratamiento de agua.

## Stack Tecnológico
- **Frontend:** React + Vite + TailwindCSS + React Router
- **Backend:** Node.js + Express + SQLite (better-sqlite3)
- **Auth:** JWT Tokens

## Estructura del Proyecto
```
AquaCRM/
├── client/          # Frontend React
├── server/          # Backend Node.js
├── package.json     # Root package.json
└── README.md
```

## Comandos
- `npm install` - Instalar dependencias
- `npm run dev` - Ejecutar frontend y backend en desarrollo
- `npm run server` - Solo backend
- `npm run client` - Solo frontend

## Roles de Usuario
- **Admin:** Acceso total, ve todos los clientes y vendedores
- **Vendedor:** Solo ve sus propios clientes y ventas
