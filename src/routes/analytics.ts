import { Router } from 'express';
import { dbGet, dbAll } from '../database/connection';
import { authMiddleware, AuthRequest } from '../middleware/auth';

const router = Router();

// Get dashboard data
router.get('/dashboard', authMiddleware, async (req: AuthRequest, res) => {
  try {
    // Total sales count
    const salesCount: any = await dbGet(
      'SELECT COUNT(*) as count FROM sales WHERE userId = ?',
      [req.userId]
    );

    // Total revenue
    const revenue: any = await dbGet(
      'SELECT SUM(totalPrice) as total FROM sales WHERE userId = ?',
      [req.userId]
    );

    // Total waste
    const waste: any = await dbGet(
      'SELECT SUM(estimatedLoss) as total FROM waste WHERE userId = ?',
      [req.userId]
    );

    // Top products
    const topProducts = await dbAll(
      `SELECT product, SUM(totalPrice) as revenue 
       FROM sales 
       WHERE userId = ? 
       GROUP BY product 
       ORDER BY revenue DESC 
       LIMIT 5`,
      [req.userId]
    );

    // Sales by day of week
    const salesByDay = await dbAll(
      `SELECT 
        CASE CAST(strftime('%w', date) AS INTEGER)
          WHEN 0 THEN 'Dom'
          WHEN 1 THEN 'Seg'
          WHEN 2 THEN 'Ter'
          WHEN 3 THEN 'Qua'
          WHEN 4 THEN 'Qui'
          WHEN 5 THEN 'Sex'
          WHEN 6 THEN 'Sáb'
        END as day,
        COUNT(*) as sales
       FROM sales
       WHERE userId = ?
       GROUP BY strftime('%w', date)
       ORDER BY strftime('%w', date)`,
      [req.userId]
    );

    // Waste by category
    const wasteByCategory = await dbAll(
      `SELECT category, SUM(estimatedLoss) as waste
       FROM waste
       WHERE userId = ?
       GROUP BY category`,
      [req.userId]
    );

    // Stock alerts (low stock items)
    const stockAlerts = await dbAll(
      'SELECT * FROM stock WHERE userId = ? AND quantity <= minQuantity',
      [req.userId]
    );

    res.json({
      totalSales: salesCount.count || 0,
      totalRevenue: revenue.total || 0,
      totalWaste: waste.total || 0,
      topProducts,
      salesByDay,
      wasteByCategory,
      stockAlerts,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Erro ao buscar dados do dashboard' });
  }
});

// Get ABC Analysis
router.get('/abc', authMiddleware, async (req: AuthRequest, res) => {
  try {
    // Get all products with total revenue
    const products: any[] = await dbAll(
      `SELECT product, SUM(totalPrice) as totalRevenue
       FROM sales
       WHERE userId = ?
       GROUP BY product
       ORDER BY totalRevenue DESC`,
      [req.userId]
    );

    if (products.length === 0) {
      return res.json([]);
    }

    // Calculate total revenue
    const totalRevenue = products.reduce((sum, p) => sum + p.totalRevenue, 0);

    // Calculate percentage and cumulative percentage
    let cumulativePercentage = 0;
    const analysis = products.map((product) => {
      const percentage = (product.totalRevenue / totalRevenue) * 100;
      cumulativePercentage += percentage;

      // Classify
      let classification: 'A' | 'B' | 'C';
      if (cumulativePercentage <= 80) {
        classification = 'A';
      } else if (cumulativePercentage <= 95) {
        classification = 'B';
      } else {
        classification = 'C';
      }

      return {
        product: product.product,
        totalRevenue: product.totalRevenue,
        percentage,
        classification,
      };
    });

    res.json(analysis);
  } catch (error) {
    console.error('ABC analysis error:', error);
    res.status(500).json({ message: 'Erro ao gerar análise ABC' });
  }
});

export default router;
