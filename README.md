# 📊 InteligênciaDados - Sistema de Gestão para Microempresas

Sistema web completo de inteligência de dados desenvolvido para microempresas locais, permitindo análise de vendas, controle de estoque, gestão de desperdício e insights estratégicos através da Curva ABC.


# 📸 Demonstração Visual

Veja abaixo exemplos das principais telas do sistema InteligênciaDados:

## Dashboard

<img width="1915" height="1002" alt="image" src="https://github.com/user-attachments/assets/08a39753-eef4-4914-9726-7722d83e635f" />

## Vendas
<img width="1915" height="1002" alt="image" src="https://github.com/user-attachments/assets/1c93299a-1ecf-4fc5-ab83-987f748e39f3" />


## Estoque
<img width="1915" height="1002" alt="image" src="https://github.com/user-attachments/assets/c79134b7-b194-41b8-a5fd-a1df3b147d37" />


## Desperdício
<img width="1915" height="1002" alt="image" src="https://github.com/user-attachments/assets/a488111a-6de7-4011-b91e-f986ed7df201" />


## Análises Avançadas
<img width="1915" height="1002" alt="image" src="https://github.com/user-attachments/assets/5227fc72-047b-4a22-8f12-df28fbba5882" />


## 🎯 Sobre o Projeto

Este projeto foi desenvolvido como parte do **Projeto de Extensão: Inteligência de Dados para Microempresas Locais**, visando:

- **Empresa A (Mini-mercado Completo)**: Padaria, Açougue e Fruteira
- **Empresa B (Mini-mercado Express)**: Padaria e Fruteira
- **Empresa C (Oficina de Motos)**: Serviços e peças

### Objetivos Principais

✅ Reduzir desperdício de perecíveis em até 15%  
✅ Otimizar gestão de estoque com alertas inteligentes  
✅ Fornecer análise ABC para decisões estratégicas  
✅ Interface simples e intuitiva para uso diário  
✅ Dashboards visuais com gráficos em tempo real  

## 🚀 Tecnologias Utilizadas

### Frontend
- **React 19** + **TypeScript**
- **Tailwind CSS** - Estilização moderna
- **Recharts** - Gráficos interativos
- **React Router** - Navegação
- **TanStack Query** - Gerenciamento de estado
- **Lucide React** - Ícones

### Backend
- **Node.js** + **Express**
- **TypeScript**
- **SQLite** - Banco de dados
- **JWT** - Autenticação
- **bcryptjs** - Criptografia de senhas

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ instalado
- npm ou yarn

### Passo 1: Clonar o repositório
```bash
cd /home/enricoramos/pixforce/est
```

### Passo 2: Instalar dependências

**Backend:**
```bash
npm install
```

**Frontend:**
```bash
cd client
npm install
cd ..
```

### Passo 3: Configurar variáveis de ambiente
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações.

### Passo 4: Inicializar banco de dados
```bash
npm run init-db
npm run seed-db
```

## 🏃 Executar o Projeto

### Modo Desenvolvimento

**Terminal 1 - Backend:**
```bash
npm run dev
```
Servidor rodando em: http://localhost:3000

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```
Aplicação rodando em: http://localhost:5173

## 👤 Credenciais de Demo

Após executar o seed, use:
- **Email:** demo@mercado.com
- **Senha:** demo123

## 📱 Funcionalidades

### 🏠 Dashboard
- Visão geral de vendas e receita
- Gráficos de vendas por dia da semana
- Desperdício por categoria
- Top 5 produtos mais vendidos
- Alertas de estoque baixo

### 🛒 Vendas
- Registro rápido de vendas
- Busca por produto ou categoria
- Histórico completo
- Controle de desperdício por venda

### 📦 Estoque
- Gestão completa de inventário
- Alertas automáticos de estoque baixo
- Controle de validade para perecíveis
- Custo unitário por item

### 🗑️ Desperdício
- Registro de perdas
- Análise por categoria
- Cálculo automático de prejuízo
- Motivos de desperdício

### 👥 Clientes (Oficinas)
- Cadastro de clientes
- Histórico de serviços
- Alertas de manutenção preventiva
- Gestão de veículos

### 📊 Análises
- **Curva ABC** completa
- Classificação automática de produtos
- Insights estratégicos
- Recomendações de foco

## 🗂️ Estrutura do Projeto

```
/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── api/           # Integração com backend
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   └── types/         # TypeScript types
│   └── ...
├── src/                   # Backend Node.js
│   ├── database/          # Configuração DB
│   ├── middleware/        # Auth middleware
│   ├── routes/            # Rotas da API
│   └── server.ts          # Servidor principal
├── package.json
└── README.md
```

## 🔐 Segurança

- Senhas criptografadas com bcrypt
- Autenticação JWT
- Proteção de rotas
- Validação de dados

## 📈 Análise ABC

O sistema implementa a **Curva ABC (80-20)** para análise de produtos:

- **Classe A**: 20% dos produtos → 80% da receita (PRIORIZE)
- **Classe B**: 30% dos produtos → 15% da receita (MONITORE)
- **Classe C**: 50% dos produtos → 5% da receita (AVALIE)

## 🤝 Contribuindo

Este projeto foi desenvolvido como trabalho acadêmico, mas contribuições são bem-vindas!

## 📄 Licença

Este projeto é de código aberto para fins educacionais.

## 👨‍💻 Autor

Desenvolvido como parte do Projeto de Extensão Universitária

## 📞 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação
2. Confira os logs do servidor
3. Abra uma issue no repositório

---

**Nota**: Este é um MVP (Produto Mínimo Viável) focado em demonstrar o poder da análise de dados para microempresas. Customize conforme necessário para seu negócio!

🎯 **Transforme dados em decisões inteligentes!**
