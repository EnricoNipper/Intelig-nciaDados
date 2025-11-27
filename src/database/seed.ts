import { dbRun } from './connection';
import bcrypt from 'bcryptjs';

const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database with demo data...');

    // Create demo user
    const hashedPassword = await bcrypt.hash('demo123', 10);
    const userResult = await dbRun(
      'INSERT INTO users (name, email, password, businessName, businessType) VALUES (?, ?, ?, ?, ?)',
      ['Demo User', 'demo@mercado.com', hashedPassword, 'Mercado Demo', 'mercado-completo']
    );

    const userId = userResult.lastID;
    console.log(`✅ Demo user created (ID: ${userId})`);

    // Sample sales data
    const salesData = [
      { date: '2025-11-20', product: 'Pão Francês', category: 'Padaria', quantity: 50, unitPrice: 0.60, waste: 5 },
      { date: '2025-11-20', product: 'Picanha', category: 'Açougue', quantity: 2, unitPrice: 45.00, waste: 0 },
      { date: '2025-11-20', product: 'Banana', category: 'Fruteira', quantity: 10, unitPrice: 3.50, waste: 1 },
      { date: '2025-11-21', product: 'Pão Francês', category: 'Padaria', quantity: 45, unitPrice: 0.60, waste: 3 },
      { date: '2025-11-21', product: 'Filé Mignon', category: 'Açougue', quantity: 1.5, unitPrice: 55.00, waste: 0 },
      { date: '2025-11-21', product: 'Maçã', category: 'Fruteira', quantity: 8, unitPrice: 4.00, waste: 2 },
      { date: '2025-11-22', product: 'Pão de Forma', category: 'Padaria', quantity: 15, unitPrice: 8.50, waste: 1 },
      { date: '2025-11-22', product: 'Frango', category: 'Açougue', quantity: 5, unitPrice: 12.00, waste: 0 },
      { date: '2025-11-22', product: 'Laranja', category: 'Fruteira', quantity: 12, unitPrice: 2.50, waste: 3 },
      { date: '2025-11-23', product: 'Pão Francês', category: 'Padaria', quantity: 60, unitPrice: 0.60, waste: 8 },
      { date: '2025-11-23', product: 'Costela', category: 'Açougue', quantity: 3, unitPrice: 28.00, waste: 0 },
      { date: '2025-11-24', product: 'Croissant', category: 'Padaria', quantity: 20, unitPrice: 4.50, waste: 2 },
      { date: '2025-11-24', product: 'Mamão', category: 'Fruteira', quantity: 6, unitPrice: 5.00, waste: 1 },
      { date: '2025-11-25', product: 'Pão Francês', category: 'Padaria', quantity: 55, unitPrice: 0.60, waste: 6 },
      { date: '2025-11-25', product: 'Linguiça', category: 'Açougue', quantity: 4, unitPrice: 18.00, waste: 0 },
      { date: '2025-11-26', product: 'Abacaxi', category: 'Fruteira', quantity: 5, unitPrice: 6.00, waste: 0 },
    ];

    for (const sale of salesData) {
      const totalPrice = sale.quantity * sale.unitPrice;
      await dbRun(
        'INSERT INTO sales (userId, date, product, category, quantity, unitPrice, totalPrice, waste) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [userId, sale.date, sale.product, sale.category, sale.quantity, sale.unitPrice, totalPrice, sale.waste]
      );
    }
    console.log(`✅ ${salesData.length} sales records created`);

    // Sample stock data
    const stockData = [
      { product: 'Pão Francês', category: 'Padaria', quantity: 100, minQuantity: 50, unitCost: 0.40 },
      { product: 'Picanha', category: 'Açougue', quantity: 5, minQuantity: 2, unitCost: 40.00 },
      { product: 'Banana', category: 'Fruteira', quantity: 30, minQuantity: 20, unitCost: 2.50 },
      { product: 'Maçã', category: 'Fruteira', quantity: 15, minQuantity: 10, unitCost: 3.00 },
      { product: 'Frango', category: 'Açougue', quantity: 3, minQuantity: 5, unitCost: 10.00 },
      { product: 'Laranja', category: 'Fruteira', quantity: 8, minQuantity: 15, unitCost: 1.80 },
    ];

    for (const stock of stockData) {
      await dbRun(
        'INSERT INTO stock (userId, product, category, quantity, minQuantity, unitCost) VALUES (?, ?, ?, ?, ?, ?)',
        [userId, stock.product, stock.category, stock.quantity, stock.minQuantity, stock.unitCost]
      );
    }
    console.log(`✅ ${stockData.length} stock items created`);

    // Sample waste data
    const wasteData = [
      { date: '2025-11-20', product: 'Pão Francês', category: 'Padaria', quantity: 5, reason: 'Sobra', estimatedLoss: 3.00 },
      { date: '2025-11-20', product: 'Banana', category: 'Fruteira', quantity: 1, reason: 'Estragado', estimatedLoss: 3.50 },
      { date: '2025-11-22', product: 'Laranja', category: 'Fruteira', quantity: 3, reason: 'Vencimento', estimatedLoss: 7.50 },
      { date: '2025-11-23', product: 'Pão Francês', category: 'Padaria', quantity: 8, reason: 'Sobra', estimatedLoss: 4.80 },
      { date: '2025-11-25', product: 'Mamão', category: 'Fruteira', quantity: 1, reason: 'Danificado', estimatedLoss: 5.00 },
    ];

    for (const waste of wasteData) {
      await dbRun(
        'INSERT INTO waste (userId, product, category, quantity, reason, date, estimatedLoss) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [userId, waste.product, waste.category, waste.quantity, waste.reason, waste.date, waste.estimatedLoss]
      );
    }
    console.log(`✅ ${wasteData.length} waste records created`);

    console.log('\n🎉 Database seeded successfully!');
    console.log('\n📝 Demo credentials:');
    console.log('   Email: demo@mercado.com');
    console.log('   Password: demo123\n');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

// Run if executed directly
if (require.main === module) {
  seedDatabase().then(() => process.exit(0));
}

export default seedDatabase;
