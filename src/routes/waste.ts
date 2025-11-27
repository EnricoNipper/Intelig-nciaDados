import { Router } from 'express';
import { dbRun, dbAll } from '../database/connection';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all waste
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const waste = await dbAll(
      'SELECT * FROM waste WHERE userId = ? ORDER BY date DESC',
      [req.userId]
    );
    res.json(waste);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar desperdício' });
  }
});

// Create waste record
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { product, category, quantity, reason, date, estimatedLoss } = req.body;

    const result = await dbRun(
      'INSERT INTO waste (userId, product, category, quantity, reason, date, estimatedLoss) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.userId, product, category, quantity, reason, date, estimatedLoss]
    );

    res.status(201).json({ success: true, id: result.lastID });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao registrar desperdício' });
  }
});

export default router;
