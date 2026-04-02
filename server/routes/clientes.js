import express from 'express';
import db from '../database.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.js';

const router = express.Router();

// Estadísticas para dashboard (DEBE IR ANTES de /:id)
router.get('/stats/dashboard', authMiddleware, (req, res) => {
  try {
    let stats;
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
    
    if (req.user.role === 'admin') {
      const totalClientes = db.data.clientes.length;
      const totalVentas = db.data.clientes
        .filter(c => !c.fechaCancelacion)
        .reduce((sum, c) => sum + (c.totalVenta || 0), 0);
      const totalVendedores = db.data.users.filter(u => u.role === 'vendedor').length;
      const ventasMes = db.data.clientes.filter(c => c.fechaVenta >= startOfMonth).length;
      
      stats = {
        totalClientes,
        totalVentas,
        totalVendedores,
        ventasMes
      };
    } else {
      const misClientes = db.data.clientes.filter(c => c.vendedorId === req.user.id);
      const totalClientes = misClientes.length;
      const totalVentas = misClientes
        .filter(c => !c.fechaCancelacion)
        .reduce((sum, c) => sum + (c.totalVenta || 0), 0);
      const ventasMes = misClientes.filter(c => c.fechaVenta >= startOfMonth).length;
      
      stats = {
        totalClientes,
        totalVentas,
        ventasMes
      };
    }
    
    res.json(stats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

// Obtener todos los clientes (filtrado por rol)
router.get('/', authMiddleware, (req, res) => {
  try {
    let clientes;
    if (req.user.role === 'admin') {
      clientes = db.data.clientes.map(c => {
        const vendedor = db.data.users.find(u => u.id === c.vendedorId);
        return { ...c, vendedorNombre: vendedor?.nombre || 'Desconocido' };
      });
    } else {
      clientes = db.data.clientes
        .filter(c => c.vendedorId === req.user.id)
        .map(c => {
          const vendedor = db.data.users.find(u => u.id === c.vendedorId);
          return { ...c, vendedorNombre: vendedor?.nombre || 'Desconocido' };
        });
    }
    // Ordenar por fecha de creación descendente
    clientes.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(clientes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al obtener clientes' });
  }
});

// Obtener un cliente por ID
router.get('/:id', authMiddleware, (req, res) => {
  try {
    const cliente = db.data.clientes.find(c => c.id === parseInt(req.params.id));

    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    // Verificar permisos
    if (req.user.role !== 'admin' && cliente.vendedorId !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permiso para ver este cliente' });
    }

    const vendedor = db.data.users.find(u => u.id === cliente.vendedorId);
    res.json({ ...cliente, vendedorNombre: vendedor?.nombre || 'Desconocido' });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener cliente' });
  }
});

// Crear nuevo cliente
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      nombre, apellido, telefono, email, direccion, ciudad, estado, zipCode,
      personasEnCasa, fechaVenta, fechaCancelacion, numeroTienda, totalVenta,
      financeCompany, pagoMensual, interes, equiposOfrecidos, productosOfrecidos, promocion
    } = req.body;

    const newCliente = {
      id: db.data.nextClienteId++,
      nombre,
      apellido,
      telefono,
      email,
      direccion,
      ciudad,
      estado,
      zipCode,
      personasEnCasa,
      vendedorId: req.user.id,
      fechaVenta,
      fechaCancelacion,
      numeroTienda,
      totalVenta,
      financeCompany,
      pagoMensual,
      interes,
      equiposOfrecidos,
      productosOfrecidos,
      promocion,
      createdAt: new Date().toISOString()
    };

    db.data.clientes.push(newCliente);
    await db.write();
    
    res.status(201).json(newCliente);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al crear cliente' });
  }
});

// Actualizar cliente
router.put('/:id', authMiddleware, async (req, res) => {
  try {
    const clienteIndex = db.data.clientes.findIndex(c => c.id === parseInt(req.params.id));
    
    if (clienteIndex === -1) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    const cliente = db.data.clientes[clienteIndex];

    // Verificar permisos
    if (req.user.role !== 'admin' && cliente.vendedorId !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permiso para editar este cliente' });
    }

    const {
      nombre, apellido, telefono, email, direccion, ciudad, estado, zipCode,
      personasEnCasa, fechaVenta, fechaCancelacion, numeroTienda, totalVenta,
      financeCompany, pagoMensual, interes, equiposOfrecidos, productosOfrecidos, promocion
    } = req.body;

    db.data.clientes[clienteIndex] = {
      ...cliente,
      nombre,
      apellido,
      telefono,
      email,
      direccion,
      ciudad,
      estado,
      zipCode,
      personasEnCasa,
      fechaVenta,
      fechaCancelacion,
      numeroTienda,
      totalVenta,
      financeCompany,
      pagoMensual,
      interes,
      equiposOfrecidos,
      productosOfrecidos,
      promocion
    };

    await db.write();
    res.json(db.data.clientes[clienteIndex]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al actualizar cliente' });
  }
});

// Eliminar cliente
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const clienteIndex = db.data.clientes.findIndex(c => c.id === parseInt(req.params.id));
    
    if (clienteIndex === -1) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }

    // Solo admin puede eliminar
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Solo administradores pueden eliminar clientes' });
    }

    db.data.clientes.splice(clienteIndex, 1);
    await db.write();
    
    res.json({ message: 'Cliente eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar cliente' });
  }
});

export default router;
