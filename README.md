# Digital Wallet IBK - Frontend

Interface web em Vue.js 3 para a Digital Wallet API.

## 🚀 Início Rápido

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Build para produção
npm run build
```

## 📱 Funcionalidades

- ✅ Login e Registro de usuários
- ✅ Dashboard com saldo em tempo real
- ✅ Depósitos
- ✅ Saques
- ✅ Transferências entre contas
- ✅ Extrato detalhado com filtros de data
- ✅ Limites diários

## 🛠️ Tecnologias

- Vue.js 3 (Composition API)
- Vue Router 4
- Axios
- Vite
- CSS Vanilla

## ⚙️ Configuração

### Variáveis de Ambiente

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

**Variáveis disponíveis:**

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Digital Wallet IBK
VITE_APP_VERSION=1.0.0
VITE_PORT=3000
```

**Em produção ou Docker, ajuste conforme necessário:**

```env
VITE_API_URL=https://api.seudominio.com/api
```

### Docker

Para executar com Docker:

```bash
# Produção
docker compose up -d

# Desenvolvimento (com hot reload)
docker compose --profile dev up -d frontend-dev
```

**📚 Veja mais:** [DOCKER.md](DOCKER.md)

## 📂 Estrutura

```
src/
├── components/           # Componentes reutilizáveis
├── views/               # Páginas da aplicação
│   ├── Login.vue
│   ├── Register.vue
│   ├── Dashboard.vue
│   ├── Deposit.vue
│   ├── Withdraw.vue
│   ├── Transfer.vue
│   └── Statement.vue
├── services/            # Serviços de API
│   └── api.js
├── composables/         # Composables Vue
│   └── useAuth.js
├── router/              # Configuração de rotas
│   └── index.js
├── App.vue              # Componente principal
├── main.js              # Entry point
└── style.css            # Estilos globais
```

## 🎨 Telas

### Login / Registro
- Autenticação com JWT
- Validação de formulários
- Feedback visual de erros

### Dashboard
- Saldo atual
- Ações rápidas (Depositar, Sacar, Transferir)
- Informações de limites diários

### Operações
- **Depósito:** Adicionar dinheiro à carteira
- **Saque:** Retirar dinheiro
- **Transferência:** Enviar para outra conta

### Extrato
- Visualização por período
- Agrupamento por dia
- Resumo consolidado
- Detalhes de cada transação

## 🔐 Autenticação

O token JWT é armazenado no `localStorage` e enviado automaticamente em todas as requisições.

## 🌐 Acesso

Após iniciar o servidor de desenvolvimento:

```
http://localhost:3000
```

## 📝 Credenciais de Teste

Após executar `./examples/api-usage.sh` na API, você terá usuários de teste disponíveis.

Ou crie uma nova conta através da tela de registro.

## 🎯 Fluxo de Uso

1. Acesse `/register` e crie uma conta
2. Faça login
3. No dashboard, veja seu saldo
4. Realize operações (depósito, saque, transferência)
5. Consulte o extrato para ver histórico

## 🐛 Troubleshooting

**Erro de CORS:**
- Certifique-se que a API Laravel está rodando
- Verifique se a API aceita requisições de `localhost:3000`

**Erro 401 (Não autorizado):**
- Faça login novamente
- Verifique se o token não expirou (validade: 60 minutos)

**API não responde:**
- Confirme que a API está rodando em `localhost:8000`
- Teste a API diretamente: `curl http://localhost:8000/api/health`

---

**Desenvolvido com Vue.js 3**
