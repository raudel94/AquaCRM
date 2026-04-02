import { Low } from 'lowdb';
import { JSONFile } from 'lowdb/node';
import bcrypt from 'bcryptjs';

// Estructura inicial de la base de datos
const defaultData = {
  users: [],
  clientes: [],
  nextUserId: 1,
  nextClienteId: 1
};

// Inicializar base de datos
const adapter = new JSONFile('aquacrm-db.json');
const db = new Low(adapter, defaultData);
await db.read();

// Si no hay datos, usar los default
if (!db.data) {
  db.data = defaultData;
  await db.write();
}

// Crear usuario admin por defecto si no existe
const adminExists = db.data.users.find(u => u.email === 'admin@aquacrm.com');
if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.data.users.push({
    id: db.data.nextUserId++,
    nombre: 'Administrador',
    email: 'admin@aquacrm.com',
    password: hashedPassword,
    role: 'admin',
    createdAt: new Date().toISOString()
  });
  await db.write();
  console.log('Usuario admin creado: admin@aquacrm.com / admin123');
}

export default db;
