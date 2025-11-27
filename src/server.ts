import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import initDatabase from './database/init';

// Routes
import authRoutes from './routes/auth';
import salesRoutes from './routes/sales';
import stockRoutes from './routes/stock';
import wasteRoutes from './routes/waste';
import customersRoutes from './routes/customers';
import analyticsRoutes from './routes/analytics';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize database
initDatabase().catch(console.error);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/sales', salesRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/waste', wasteRoutes);
app.use('/api/customers', customersRoutes);
app.use('/api/analytics', analyticsRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;
