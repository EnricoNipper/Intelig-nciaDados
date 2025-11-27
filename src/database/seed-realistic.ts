import bcrypt from 'bcrypt';
import { dbRun, dbGet } from './connection';

async function seedRealisticData() {
  console.log('🌱 Iniciando população de dados realistas...');

  try {
    // Limpar dados existentes
    await dbRun('DELETE FROM services');
    await dbRun('DELETE FROM customers');
    await dbRun('DELETE FROM waste');
    await dbRun('DELETE FROM stock');
    await dbRun('DELETE FROM sales');
    await dbRun('DELETE FROM users');
    console.log('✅ Dados antigos removidos');

    // ============================================
    // 1. MERCEARIA E AÇOUGUE SANTOSIL
    // ============================================
    const hashedPassword1 = await bcrypt.hash('santosil123', 10);
    await dbRun(
      'INSERT INTO users (name, email, password, businessName, businessType) VALUES (?, ?, ?, ?, ?)',
      ['José Santosil', 'santosil@email.com', hashedPassword1, 'Mercearia E Açougue Santosil', 'mercado-completo']
    );
    const user1 = await dbGet('SELECT * FROM users WHERE email = ?', ['santosil@email.com']);
    console.log('✅ Conta 1 criada: Mercearia E Açougue Santosil');

    // Produtos do Santosil
    const produtosSantosil = [
      // Frutas
      { name: 'Banana', category: 'Frutas', unit: 'kg', price: 5.99, quantity: 150, min_quantity: 30 },
      { name: 'Maçã', category: 'Frutas', unit: 'kg', price: 7.50, quantity: 80, min_quantity: 20 },
      { name: 'Laranja', category: 'Frutas', unit: 'kg', price: 4.99, quantity: 120, min_quantity: 25 },
      { name: 'Uva', category: 'Frutas', unit: 'kg', price: 12.90, quantity: 45, min_quantity: 15 },
      { name: 'Mamão', category: 'Frutas', unit: 'un', price: 8.50, quantity: 35, min_quantity: 10 },
      
      // Legumes/Verduras
      { name: 'Batata', category: 'Legumes', unit: 'kg', price: 6.50, quantity: 200, min_quantity: 40 },
      { name: 'Tomate', category: 'Legumes', unit: 'kg', price: 8.90, quantity: 90, min_quantity: 20 },
      { name: 'Cebola', category: 'Legumes', unit: 'kg', price: 5.50, quantity: 110, min_quantity: 25 },
      { name: 'Alho', category: 'Legumes', unit: 'kg', price: 32.00, quantity: 15, min_quantity: 5 },
      { name: 'Alface', category: 'Verduras', unit: 'un', price: 3.50, quantity: 60, min_quantity: 15 },
      
      // Grãos e Cereais
      { name: 'Arroz 5kg', category: 'Grãos', unit: 'un', price: 28.90, quantity: 80, min_quantity: 20 },
      { name: 'Feijão Preto 1kg', category: 'Grãos', unit: 'un', price: 9.90, quantity: 120, min_quantity: 30 },
      { name: 'Farinha de Trigo 1kg', category: 'Farinhas', unit: 'un', price: 5.50, quantity: 70, min_quantity: 20 },
      
      // Óleos e Gorduras
      { name: 'Óleo de Soja 900ml', category: 'Óleos', unit: 'un', price: 8.90, quantity: 95, min_quantity: 25 },
      
      // Bebidas
      { name: 'Café Torrado 500g', category: 'Bebidas', unit: 'un', price: 18.50, quantity: 55, min_quantity: 15 },
      { name: 'Cerveja Lata 350ml', category: 'Bebidas', unit: 'un', price: 3.50, quantity: 240, min_quantity: 60 },
      { name: 'Vinho Tinto 750ml', category: 'Bebidas', unit: 'un', price: 35.90, quantity: 30, min_quantity: 10 },
      
      // Massas
      { name: 'Macarrão Espaguete 500g', category: 'Massas', unit: 'un', price: 4.90, quantity: 100, min_quantity: 25 },
      { name: 'Macarrão Parafuso 500g', category: 'Massas', unit: 'un', price: 4.90, quantity: 85, min_quantity: 20 },
      
      // Laticínios
      { name: 'Queijo Mussarela kg', category: 'Laticínios', unit: 'kg', price: 45.90, quantity: 25, min_quantity: 8 },
      { name: 'Queijo Prato kg', category: 'Laticínios', unit: 'kg', price: 48.90, quantity: 20, min_quantity: 6 },
      { name: 'Iogurte Natural 170g', category: 'Laticínios', unit: 'un', price: 2.50, quantity: 150, min_quantity: 40 },
      
      // Carnes
      { name: 'Carne Bovina (Alcatra) kg', category: 'Carnes', unit: 'kg', price: 42.90, quantity: 80, min_quantity: 15 },
      { name: 'Carne Bovina (Patinho) kg', category: 'Carnes', unit: 'kg', price: 38.90, quantity: 90, min_quantity: 20 },
      { name: 'Frango Inteiro kg', category: 'Carnes', unit: 'kg', price: 12.90, quantity: 150, min_quantity: 30 },
      { name: 'Frango Peito kg', category: 'Carnes', unit: 'kg', price: 18.90, quantity: 70, min_quantity: 15 },
      { name: 'Costela Suína kg', category: 'Carnes', unit: 'kg', price: 22.90, quantity: 45, min_quantity: 10 },
      { name: 'Linguiça Toscana kg', category: 'Carnes', unit: 'kg', price: 24.90, quantity: 55, min_quantity: 12 },
      
      // Limpeza
      { name: 'Detergente 500ml', category: 'Limpeza', unit: 'un', price: 2.50, quantity: 180, min_quantity: 50 },
      { name: 'Sabão em Pó 1kg', category: 'Limpeza', unit: 'un', price: 12.90, quantity: 95, min_quantity: 25 },
    ];

    for (const produto of produtosSantosil) {
      await dbRun(
        'INSERT INTO stock (userId, product, category, quantity, minQuantity, unitCost) VALUES (?, ?, ?, ?, ?, ?)',
        [user1.id, produto.name, produto.category, produto.quantity, produto.min_quantity, produto.price]
      );
    }
    console.log(`✅ ${produtosSantosil.length} produtos adicionados ao Santosil`);

    // Gerar vendas realistas para Santosil (últimos 90 dias)
    const vendas1 = await gerarVendasRealistas(user1.id, produtosSantosil, 30, 'santosil');
    console.log(`✅ ${vendas1} vendas geradas para Santosil`);

    // Gerar perdas realistas
    await gerarPerdasRealistas(user1.id, ['Banana', 'Alface', 'Tomate', 'Frango Inteiro kg', 'Queijo Mussarela kg']);
    console.log('✅ Perdas geradas para Santosil');

    // ============================================
    // 2. FRUTEIRA CLAUDIA
    // ============================================
    const hashedPassword2 = await bcrypt.hash('claudia123', 10);
    await dbRun(
      'INSERT INTO users (name, email, password, businessName, businessType) VALUES (?, ?, ?, ?, ?)',
      ['Claudia Fruteira', 'claudia@email.com', hashedPassword2, 'Fruteira Claudia', 'mercado-expresso']
    );
    const user2 = await dbGet('SELECT * FROM users WHERE email = ?', ['claudia@email.com']);
    console.log('✅ Conta 2 criada: Fruteira Claudia');

    // Produtos da Fruteira
    const produtosClaudia = [
      // Frutas
      { name: 'Banana', category: 'Frutas', unit: 'kg', price: 5.50, quantity: 200, min_quantity: 50 },
      { name: 'Maçã', category: 'Frutas', unit: 'kg', price: 7.00, quantity: 120, min_quantity: 30 },
      { name: 'Laranja', category: 'Frutas', unit: 'kg', price: 4.50, quantity: 180, min_quantity: 40 },
      { name: 'Uva', category: 'Frutas', unit: 'kg', price: 12.00, quantity: 60, min_quantity: 20 },
      { name: 'Mamão', category: 'Frutas', unit: 'un', price: 8.00, quantity: 45, min_quantity: 15 },
      { name: 'Melancia', category: 'Frutas', unit: 'un', price: 15.00, quantity: 30, min_quantity: 10 },
      { name: 'Melão', category: 'Frutas', unit: 'un', price: 12.00, quantity: 25, min_quantity: 8 },
      { name: 'Abacaxi', category: 'Frutas', unit: 'un', price: 6.50, quantity: 40, min_quantity: 12 },
      { name: 'Manga', category: 'Frutas', unit: 'kg', price: 9.90, quantity: 55, min_quantity: 15 },
      
      // Legumes/Verduras
      { name: 'Batata', category: 'Legumes', unit: 'kg', price: 6.00, quantity: 150, min_quantity: 40 },
      { name: 'Tomate', category: 'Legumes', unit: 'kg', price: 8.50, quantity: 100, min_quantity: 25 },
      { name: 'Cebola', category: 'Legumes', unit: 'kg', price: 5.00, quantity: 120, min_quantity: 30 },
      { name: 'Alho', category: 'Legumes', unit: 'kg', price: 30.00, quantity: 20, min_quantity: 8 },
      { name: 'Alface', category: 'Verduras', unit: 'un', price: 3.00, quantity: 80, min_quantity: 20 },
      { name: 'Cenoura', category: 'Legumes', unit: 'kg', price: 5.50, quantity: 70, min_quantity: 20 },
      { name: 'Brócolis', category: 'Verduras', unit: 'un', price: 8.90, quantity: 35, min_quantity: 10 },
    ];

    for (const produto of produtosClaudia) {
      await dbRun(
        'INSERT INTO stock (userId, product, category, quantity, minQuantity, unitCost) VALUES (?, ?, ?, ?, ?, ?)',
        [user2.id, produto.name, produto.category, produto.quantity, produto.min_quantity, produto.price]
      );
    }
    console.log(`✅ ${produtosClaudia.length} produtos adicionados à Fruteira Claudia`);

    // Gerar vendas para Claudia
    const vendas2 = await gerarVendasRealistas(user2.id, produtosClaudia, 30, 'claudia');
    console.log(`✅ ${vendas2} vendas geradas para Fruteira Claudia`);

    // Gerar perdas
    await gerarPerdasRealistas(user2.id, ['Banana', 'Alface', 'Tomate', 'Mamão', 'Melancia']);
    console.log('✅ Perdas geradas para Fruteira Claudia');

    // ============================================
    // 3. SHREK MOTOS
    // ============================================
    const hashedPassword3 = await bcrypt.hash('shrek123', 10);
    await dbRun(
      'INSERT INTO users (name, email, password, businessName, businessType) VALUES (?, ?, ?, ?, ?)',
      ['Shrek Motos Ltda', 'shrek@email.com', hashedPassword3, 'Shrek Motos', 'oficina-motos']
    );
    const user3 = await dbGet('SELECT * FROM users WHERE email = ?', ['shrek@email.com']);
    console.log('✅ Conta 3 criada: Shrek Motos');

    // Produtos/Peças da Shrek Motos
    const produtosShrek = [
      // Óleos e Lubrificantes
      { name: 'Óleo Motor 4T 1L', category: 'Lubrificantes', unit: 'un', price: 35.90, quantity: 45, min_quantity: 12 },
      { name: 'Óleo Motor 4T Sintético 1L', category: 'Lubrificantes', unit: 'un', price: 65.90, quantity: 25, min_quantity: 8 },
      { name: 'Óleo Suspensão 1L', category: 'Lubrificantes', unit: 'un', price: 42.00, quantity: 18, min_quantity: 6 },
      
      // Filtros
      { name: 'Filtro Óleo Honda/Yamaha', category: 'Filtros', unit: 'un', price: 18.50, quantity: 60, min_quantity: 15 },
      { name: 'Filtro Ar CG/Titan', category: 'Filtros', unit: 'un', price: 25.00, quantity: 35, min_quantity: 10 },
      { name: 'Filtro Ar XTZ/Fazer', category: 'Filtros', unit: 'un', price: 32.00, quantity: 28, min_quantity: 8 },
      
      // Sistema de Ignição
      { name: 'Vela Ignição NGK', category: 'Ignição', unit: 'un', price: 12.90, quantity: 80, min_quantity: 20 },
      { name: 'Vela Ignição Iridium', category: 'Ignição', unit: 'un', price: 45.00, quantity: 15, min_quantity: 5 },
      
      // Sistema de Freios
      { name: 'Pastilha Freio Dianteira', category: 'Freios', unit: 'jogo', price: 45.90, quantity: 40, min_quantity: 12 },
      { name: 'Pastilha Freio Traseira', category: 'Freios', unit: 'jogo', price: 38.90, quantity: 35, min_quantity: 10 },
      { name: 'Lona Freio Tambor', category: 'Freios', unit: 'jogo', price: 28.00, quantity: 30, min_quantity: 10 },
      { name: 'Fluido Freio DOT 4 500ml', category: 'Freios', unit: 'un', price: 22.90, quantity: 25, min_quantity: 8 },
      
      // Transmissão
      { name: 'Kit Relação (Coroa+Pinhão+Corrente) CG', category: 'Transmissão', unit: 'kit', price: 185.00, quantity: 15, min_quantity: 5 },
      { name: 'Kit Relação XTZ 150', category: 'Transmissão', unit: 'kit', price: 220.00, quantity: 12, min_quantity: 4 },
      { name: 'Corrente 428H 120 Elos', category: 'Transmissão', unit: 'un', price: 95.00, quantity: 20, min_quantity: 6 },
      
      // Cabos
      { name: 'Cabo Embreagem CG', category: 'Cabos', unit: 'un', price: 28.00, quantity: 25, min_quantity: 8 },
      { name: 'Cabo Acelerador Universal', category: 'Cabos', unit: 'un', price: 22.00, quantity: 30, min_quantity: 10 },
      
      // Pneus e Câmaras
      { name: 'Pneu Dianteiro 80/100-18', category: 'Pneus', unit: 'un', price: 180.00, quantity: 12, min_quantity: 4 },
      { name: 'Pneu Traseiro 100/90-18', category: 'Pneus', unit: 'un', price: 220.00, quantity: 10, min_quantity: 3 },
      { name: 'Câmara Ar 18', category: 'Pneus', unit: 'un', price: 35.00, quantity: 25, min_quantity: 8 },
      
      // Rolamentos e Retentores
      { name: 'Rolamento Roda Dianteira', category: 'Rolamentos', unit: 'un', price: 32.00, quantity: 30, min_quantity: 10 },
      { name: 'Rolamento Roda Traseira', category: 'Rolamentos', unit: 'un', price: 38.00, quantity: 28, min_quantity: 10 },
      { name: 'Retentor Bengala (par)', category: 'Retentores', unit: 'par', price: 45.00, quantity: 20, min_quantity: 6 },
      
      // Sistema Elétrico
      { name: 'Lâmpada Farol H4 12V', category: 'Elétrica', unit: 'un', price: 15.00, quantity: 40, min_quantity: 12 },
      { name: 'Lâmpada LED Farol H4', category: 'Elétrica', unit: 'un', price: 65.00, quantity: 15, min_quantity: 5 },
      { name: 'Bateria 12V 5Ah', category: 'Elétrica', unit: 'un', price: 145.00, quantity: 10, min_quantity: 3 },
      { name: 'Bateria 12V 8Ah', category: 'Elétrica', unit: 'un', price: 195.00, quantity: 8, min_quantity: 2 },
      
      // Acessórios
      { name: 'Manopla Anatômica (par)', category: 'Acessórios', unit: 'par', price: 28.00, quantity: 35, min_quantity: 10 },
      { name: 'Kit Juntas Motor CG', category: 'Motor', unit: 'kit', price: 85.00, quantity: 12, min_quantity: 4 },
    ];

    for (const produto of produtosShrek) {
      await dbRun(
        'INSERT INTO stock (userId, product, category, quantity, minQuantity, unitCost) VALUES (?, ?, ?, ?, ?, ?)',
        [user3.id, produto.name, produto.category, produto.quantity, produto.min_quantity, produto.price]
      );
    }
    console.log(`✅ ${produtosShrek.length} produtos/peças adicionados à Shrek Motos`);

    // Gerar serviços/vendas para Shrek Motos
    const vendas3 = await gerarVendasRealistas(user3.id, produtosShrek, 30, 'shrek');
    console.log(`✅ ${vendas3} vendas/serviços gerados para Shrek Motos`);

    // Adicionar clientes para a oficina
    await gerarClientesOficina(user3.id);
    console.log('✅ Clientes adicionados à Shrek Motos');

    console.log('\n🎉 Dados realistas populados com sucesso!');
    console.log('\n📊 Resumo das contas criadas:');
    console.log('1. Mercearia E Açougue Santosil - santosil@email.com / santosil123');
    console.log('2. Fruteira Claudia - claudia@email.com / claudia123');
    console.log('3. Shrek Motos - shrek@email.com / shrek123');

  } catch (error) {
    console.error('❌ Erro ao popular dados:', error);
    throw error;
  }
}

// Função para gerar vendas realistas
async function gerarVendasRealistas(userId: number, produtos: any[], dias: number, tipo: string): Promise<number> {
  let totalVendas = 0;
  const hoje = new Date();

  for (let i = 0; i < dias; i++) {
    const data = new Date(hoje);
    data.setDate(data.getDate() - i);

    // Número de vendas por dia varia por tipo de negócio
    let vendasPorDia = 0;
    if (tipo === 'santosil') {
      // Mercearia: 8-15 vendas por dia, mais aos finais de semana
      vendasPorDia = data.getDay() === 0 || data.getDay() === 6 ? 
        Math.floor(Math.random() * 8) + 12 : 
        Math.floor(Math.random() * 8) + 8;
    } else if (tipo === 'claudia') {
      // Fruteira: 10-20 vendas por dia
      vendasPorDia = data.getDay() === 0 || data.getDay() === 6 ? 
        Math.floor(Math.random() * 11) + 15 : 
        Math.floor(Math.random() * 11) + 10;
    } else {
      // Oficina: 3-8 serviços por dia, menos aos domingos
      vendasPorDia = data.getDay() === 0 ? 
        Math.floor(Math.random() * 3) + 1 : 
        Math.floor(Math.random() * 6) + 3;
    }

    for (let j = 0; j < vendasPorDia; j++) {
      // Selecionar produto aleatório
      const produto = produtos[Math.floor(Math.random() * produtos.length)];
      const quantidade = tipo === 'shrek' ? 
        1 : // Oficina geralmente vende 1 peça
        Math.floor(Math.random() * 5) + 1; // Mercado/fruteira: 1-5 unidades
      
      const unitPrice = produto.price;
      const totalPrice = quantidade * unitPrice;
      const waste = Math.random() < 0.1 ? Math.floor(Math.random() * 2) : 0; // 10% chance de perda

      // Adicionar hora aleatória ao dia
      const hora = Math.floor(Math.random() * 12) + 8; // 8h-20h
      const minuto = Math.floor(Math.random() * 60);
      data.setHours(hora, minuto, 0, 0);

      await dbRun(
        'INSERT INTO sales (userId, date, product, category, quantity, unitPrice, totalPrice, waste) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [userId, data.toISOString(), produto.name, produto.category, quantidade, unitPrice, totalPrice, waste]
      );

      totalVendas++;
    }
  }

  return totalVendas;
}

// Função para gerar perdas realistas
async function gerarPerdasRealistas(userId: number, produtosPerreciveis: string[]) {
  const hoje = new Date();
  
  // Gerar 10-20 registros de perda nos últimos 30 dias
  const numPerdas = Math.floor(Math.random() * 11) + 10;
  
  for (let i = 0; i < numPerdas; i++) {
    const diasAtras = Math.floor(Math.random() * 30);
    const data = new Date(hoje);
    data.setDate(data.getDate() - diasAtras);
    
    const produto = produtosPerreciveis[Math.floor(Math.random() * produtosPerreciveis.length)];
    const quantidade = Math.floor(Math.random() * 5) + 1;
    const motivos = ['Vencimento', 'Deterioração', 'Amassado', 'Quebra', 'Contaminação'];
    const motivo = motivos[Math.floor(Math.random() * motivos.length)];
    const estimatedLoss = (Math.random() * 50) + 10; // Perda estimada entre R$ 10-60
    
    await dbRun(
      'INSERT INTO waste (userId, product, category, quantity, reason, date, estimatedLoss) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [userId, produto, 'Perecível', quantidade, motivo, data.toISOString(), estimatedLoss]
    );
  }
}

// Função para gerar clientes da oficina
async function gerarClientesOficina(userId: number) {
  const clientes = [
    { name: 'João Silva', phone: '(11) 98765-4321', vehicle: 'Honda CG 160 Titan' },
    { name: 'Maria Santos', phone: '(11) 97654-3210', vehicle: 'Yamaha Factor 150' },
    { name: 'Pedro Oliveira', phone: '(11) 96543-2109', vehicle: 'Honda Bros 160' },
    { name: 'Ana Costa', phone: '(11) 95432-1098', vehicle: 'Yamaha XTZ 150 Crosser' },
    { name: 'Carlos Ferreira', phone: '(11) 94321-0987', vehicle: 'Honda CB 300' },
    { name: 'Juliana Alves', phone: '(11) 93210-9876', vehicle: 'Suzuki Intruder 150' },
    { name: 'Ricardo Lima', phone: '(11) 92109-8765', vehicle: 'Yamaha Fazer 250' },
    { name: 'Fernanda Souza', phone: '(11) 91098-7654', vehicle: 'Honda PCX 150' },
    { name: 'Roberto Martins', phone: '(11) 90987-6543', vehicle: 'Kawasaki Ninja 300' },
    { name: 'Patricia Rocha', phone: '(11) 89876-5432', vehicle: 'Yamaha MT-03' },
  ];

  for (const cliente of clientes) {
    const lastService = new Date();
    lastService.setDate(lastService.getDate() - Math.floor(Math.random() * 60));
    
    const nextService = new Date(lastService);
    nextService.setDate(nextService.getDate() + 90); // Próxima revisão em 90 dias

    await dbRun(
      'INSERT INTO customers (userId, name, phone, vehicle, lastService, nextService) VALUES (?, ?, ?, ?, ?, ?)',
      [userId, cliente.name, cliente.phone, cliente.vehicle, lastService.toISOString(), nextService.toISOString()]
    );
  }
}

// Executar o seed
seedRealisticData()
  .then(() => {
    console.log('✅ Processo concluído!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Erro:', error);
    process.exit(1);
  });
