# 🚀 Guia Rápido de Inicialização

## ✅ Status Atual

✅ Backend rodando em: **http://localhost:3000**  
⚠️ Frontend precisa ser reiniciado

## 🔧 Para Iniciar o Aplicativo

### 1. Backend (já está rodando!)
O servidor backend está ativo em `http://localhost:3000`

### 2. Frontend

**Opção A - Reiniciar o terminal do frontend:**
```bash
# Pare o processo atual (Ctrl+C) e execute:
cd /home/enricoramos/pixforce/est/client
npm run dev
```

O aplicativo estará disponível em: **http://localhost:5173**

## 👤 Credenciais de Acesso

- **Email:** demo@mercado.com
- **Senha:** demo123

## 📊 O que você vai encontrar

### Dashboard
- Resumo de vendas e receita
- Gráficos interativos
- Alertas de estoque baixo
- Top 5 produtos mais vendidos

### Vendas
- Registre vendas diárias
- Controle de perecíveis
- Histórico completo

### Estoque
- Gestão completa de inventário
- Alertas automáticos
- Controle de validade

### Desperdício
- Registro de perdas
- Análise por categoria
- Cálculo de prejuízo

### Clientes (para oficinas)
- Cadastro de clientes
- Agendamento de manutenções

### Análises
- **Curva ABC** completa
- Classificação automática de produtos
- Insights estratégicos

## 🎯 Principais Funcionalidades

- ✅ Autenticação JWT segura
- ✅ Dashboards interativos com Recharts
- ✅ Análise ABC (80-20) automática
- ✅ Alertas inteligentes de estoque
- ✅ Interface responsiva e moderna
- ✅ Banco de dados SQLite (dados persistentes)
- ✅ API RESTful completa

## 🔥 Próximos Passos

1. Acesse http://localhost:5173
2. Faça login com as credenciais demo
3. Explore o Dashboard
4. Registre uma nova venda
5. Confira a Análise ABC

## 🐛 Problemas?

### Frontend não inicia?
```bash
cd /home/enricoramos/pixforce/est/client
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Backend não está respondendo?
```bash
cd /home/enricoramos/pixforce/est
npm run dev
```

### Resetar banco de dados?
```bash
cd /home/enricoramos/pixforce/est
rm database.sqlite
npm run init-db
npm run seed-db
```

## 📚 Documentação Completa

Veja o arquivo `README.md` principal para documentação completa do projeto.

---

💡 **Dica**: Use dados reais do seu negócio para obter insights verdadeiros!
