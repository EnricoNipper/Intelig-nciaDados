import { Router } from 'express';
import { dbRun, dbAll } from '../database/connection';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all customers
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const customers = await dbAll(
      'SELECT * FROM customers WHERE userId = ? ORDER BY name',
      [req.userId]
    );
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar clientes' });
  }
});

// Create customer
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { name, phone, vehicle, lastService, nextService } = req.body;

    const result = await dbRun(
      'INSERT INTO customers (userId, name, phone, vehicle, lastService, nextService) VALUES (?, ?, ?, ?, ?, ?)',
      [req.userId, name, phone, vehicle, lastService, nextService]
    );

    res.status(201).json({ success: true, id: result.lastID });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar cliente' });
  }
});

export default router;
