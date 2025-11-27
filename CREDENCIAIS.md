# 🔑 Credenciais de Acesso - InteligênciaDados

## 📱 Como Acessar o Sistema

1. Certifique-se de que o **backend** está rodando na porta **3000**
2. Certifique-se de que o **frontend** está rodando na porta **5173**
3. Acesse: **http://localhost:5173**

---

## 👥 Contas Criadas

### 1️⃣ Mercearia e Açougue Santosil
**Tipo de Negócio:** Mercado Completo (Padaria + Açougue + Fruteira)

- **Email:** `santosil@email.com`
- **Senha:** `santosil123`
- **Produtos:** 30 itens (frutas, legumes, carnes, grãos, bebidas, laticínios, limpeza)
- **Vendas:** ~361 vendas nos últimos 30 dias
- **Receita:** R$ 18.159,50

#### Produtos em Estoque:
- 🍌 Frutas: Banana, Maçã, Laranja, Uva, Mamão
- 🥔 Legumes: Batata, Tomate, Cebola, Alho, Alface
- 🍖 Carnes: Bovina (Alcatra, Patinho), Frango, Suína (Costela, Linguiça)
- 🌾 Grãos: Arroz 5kg, Feijão Preto, Farinha de Trigo
- 🧈 Laticínios: Queijo Mussarela, Queijo Prato, Iogurte
- 🍺 Bebidas: Café, Cerveja, Vinho
- 🧼 Limpeza: Detergente, Sabão em Pó
- 🍝 Massas: Macarrão Espaguete, Macarrão Parafuso
- 🫒 Óleos: Óleo de Soja

---

### 2️⃣ Fruteira Claudia
**Tipo de Negócio:** Mercado Expresso (Fruteira + Verduras)

- **Email:** `claudia@email.com`
- **Senha:** `claudia123`
- **Produtos:** 16 itens (frutas e verduras especializadas)
- **Vendas:** ~502 vendas nos últimos 30 dias
- **Receita:** R$ 12.941,80

#### Produtos em Estoque:
- 🍌 Frutas: Banana, Maçã, Laranja, Uva, Mamão, Melancia, Melão, Abacaxi, Manga
- 🥬 Legumes/Verduras: Batata, Tomate, Cebola, Alho, Alface, Cenoura, Brócolis

---

### 3️⃣ Shrek Motos
**Tipo de Negócio:** Oficina de Motos

- **Email:** `shrek@email.com`
- **Senha:** `shrek123`
- **Produtos:** 29 peças/produtos
- **Vendas:** ~152 serviços nos últimos 30 dias
- **Receita:** R$ 10.365,70
- **Clientes:** 5 clientes cadastrados

#### Produtos/Peças em Estoque:
- 🛢️ Lubrificantes: Óleo Motor 4T, Óleo Sintético, Óleo Suspensão
- 🔧 Filtros: Filtro de Óleo, Filtro de Ar
- ⚡ Ignição: Velas NGK, Velas Iridium
- 🛑 Freios: Pastilhas, Lonas, Fluido de Freio DOT 4
- ⚙️ Transmissão: Kit Relação (CG, XTZ), Corrente Avulsa
- 🔌 Cabos: Cabo Embreagem, Cabo Acelerador
- 🛞 Pneus: Dianteiro/Traseiro 18", Câmaras de Ar
- ⚙️ Rolamentos: Roda Dianteira/Traseira, Retentores
- 💡 Elétrica: Lâmpadas H4, Lâmpadas LED, Baterias 5Ah/8Ah
- 🎨 Acessórios: Manoplas, Kit Juntas Motor

#### Clientes Cadastrados:
1. João Silva - Honda CG 160 Titan
2. Maria Santos - Yamaha Factor 150
3. Pedro Oliveira - Honda Bros 160
4. Ana Costa - Yamaha XTZ 150 Crosser
5. Carlos Ferreira - Honda CB 300

---

## 📊 Dados Simulados

Todas as contas incluem:

- ✅ **Vendas realistas** dos últimos 30 dias com variação por dia da semana
- ✅ **Produtos em estoque** com quantidades e preços
- ✅ **Registro de perdas** (para negócios com produtos perecíveis)
- ✅ **Dados para Análise ABC** (80-20 Pareto)
- ✅ **Alertas de estoque baixo**
- ✅ **Gráficos de desempenho**

---

## 🚀 Passo a Passo para Acessar

### 1. Inicie o Backend (se não estiver rodando)
```bash
cd /home/enricoramos/pixforce/est
npm run dev
```
O backend rodará em: `http://localhost:3000`

### 2. Inicie o Frontend (se não estiver rodando)
```bash
cd /home/enricoramos/pixforce/est/client
npm run dev
```
O frontend rodará em: `http://localhost:5173`

### 3. Acesse o Sistema
Abra no navegador: **http://localhost:5173**

### 4. Faça Login
Escolha uma das contas acima e use as credenciais de email e senha.

---

## 🔄 Reset dos Dados (se necessário)

Para resetar e repopular os dados:
```bash
cd /home/enricoramos/pixforce/est
npx tsx src/database/seed-realistic.ts
```

---

## 📈 Funcionalidades Disponíveis

Após fazer login, você terá acesso a:

1. **📊 Dashboard** - Visão geral com estatísticas e gráficos
2. **💰 Vendas** - Registro e histórico de vendas
3. **📦 Estoque** - Controle de produtos com alertas
4. **🗑️ Perdas** - Rastreamento de desperdícios
5. **👥 Clientes** - Gerenciamento (apenas Shrek Motos)
6. **📈 Análise ABC** - Curva 80-20 (Princípio de Pareto)

---

## 💡 Dicas

- **Santosil**: Melhor para testar análises completas com múltiplas categorias
- **Claudia**: Ideal para testar gestão de produtos perecíveis
- **Shrek Motos**: Perfeito para testar sistema de clientes e serviços

---

## 🆘 Problemas?

Se não conseguir acessar:
1. Verifique se ambos servidores estão rodando (backend e frontend)
2. Confirme que não há erros no terminal
3. Tente fazer logout e login novamente
4. Limpe o cache do navegador (Ctrl+Shift+Delete)

**Status dos Servidores:**
- Backend: http://localhost:3000 ✅
- Frontend: http://localhost:5173 ✅
