import { Router } from 'express';
import { dbRun, dbAll } from '../database/connection';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all sales
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const sales = await dbAll(
      'SELECT * FROM sales WHERE userId = ? ORDER BY date DESC',
      [req.userId]
    );
    res.json(sales);
  } catch (error) {
    console.error('Get sales error:', error);
    res.status(500).json({ message: 'Erro ao buscar vendas' });
  }
});

// Create sale
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { date, product, category, quantity, unitPrice, totalPrice, waste } = req.body;

    const result = await dbRun(
      'INSERT INTO sales (userId, date, product, category, quantity, unitPrice, totalPrice, waste) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [req.userId, date, product, category, quantity, unitPrice, totalPrice, waste || 0]
    );

    res.status(201).json({
      success: true,
      id: result.lastID,
    });
  } catch (error) {
    console.error('Create sale error:', error);
    res.status(500).json({ message: 'Erro ao criar venda' });
  }
});

// Delete sale
router.delete('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    await dbRun(
      'DELETE FROM sales WHERE id = ? AND userId = ?',
      [req.params.id, req.userId]
    );
    res.json({ success: true });
  } catch (error) {
    console.error('Delete sale error:', error);
    res.status(500).json({ message: 'Erro ao deletar venda' });
  }
});

export default router;
