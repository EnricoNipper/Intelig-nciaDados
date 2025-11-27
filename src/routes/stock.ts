import { Router } from 'express';
import { dbRun, dbAll } from '../database/connection';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get all stock items
router.get('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const stock = await dbAll(
      'SELECT * FROM stock WHERE userId = ? ORDER BY product',
      [req.userId]
    );
    res.json(stock);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar estoque' });
  }
});

// Create stock item
router.post('/', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { product, category, quantity, minQuantity, unitCost, expirationDate } = req.body;

    const result = await dbRun(
      'INSERT INTO stock (userId, product, category, quantity, minQuantity, unitCost, expirationDate) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [req.userId, product, category, quantity, minQuantity, unitCost, expirationDate]
    );

    res.status(201).json({ success: true, id: result.lastID });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar item de estoque' });
  }
});

// Update stock item
router.put('/:id', authMiddleware, async (req: AuthRequest, res) => {
  try {
    const { quantity, minQuantity, unitCost } = req.body;

    await dbRun(
      'UPDATE stock SET quantity = ?, minQuantity = ?, unitCost = ?, lastUpdated = CURRENT_TIMESTAMP WHERE id = ? AND userId = ?',
      [quantity, minQuantity, unitCost, req.params.id, req.userId]
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar estoque' });
  }
});

export default router;
