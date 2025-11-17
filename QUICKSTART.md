# 🚀 Quick Start - Digital Wallet IBK Frontend

## ✅ Status

- Frontend rodando em: **http://localhost:3000**
- API Backend: **http://localhost:8000**

## 📋 Pré-requisitos

1. **API rodando:**
   ```bash
   cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-api
   php artisan serve
   ```

2. **Frontend instalado:**
   ```bash
   cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-ibk-front
   npm install  # Já foi executado
   ```

## 🎯 Como Usar

### 1. Acessar a Aplicação

Abra seu navegador em: **http://localhost:3000**

### 2. Criar uma Conta

1. Clique em "Registre-se"
2. Preencha:
   - Nome completo
   - E-mail
   - Senha (mínimo 6 caracteres)
   - Confirmar senha
3. Clique em "Criar Conta"

### 3. Fazer Login

Se já tem conta:
1. Digite seu e-mail e senha
2. Clique em "Entrar"

### 4. Dashboard

Após login, você verá:
- **Saldo atual** em destaque
- **Ações rápidas:** Depositar, Sacar, Transferir
- **Limites diários:** Quanto você pode usar hoje

### 5. Realizar Operações

#### 💵 Depositar
1. Clique no card "Depositar"
2. Digite o valor
3. Adicione uma descrição (opcional)
4. Clique em "Depositar"

#### 💸 Sacar
1. Clique no card "Sacar"
2. Digite o valor
3. Adicione uma descrição (opcional)
4. Clique em "Sacar"

#### 🔄 Transferir
1. Clique no card "Transferir"
2. Digite a conta destino (ex: DW87654321)
3. Digite o valor
4. Adicione uma descrição (opcional)
5. Clique em "Transferir"

**💡 Dica:** Para testar transferências, crie duas contas diferentes!

### 6. Consultar Extrato

1. Clique em "Extrato" no menu superior
2. Selecione o período desejado
3. Veja todas as transações agrupadas por dia
4. Confira o resumo consolidado no final

## 🧪 Teste Rápido

### Criar Dados de Teste via API

```bash
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-api
./examples/api-usage.sh
```

Isso criará usuários e transações de exemplo.

### Ou Teste Manualmente

1. **Registre uma conta:**
   - Nome: João Silva
   - Email: joao@test.com
   - Senha: senha123

2. **Faça um depósito:**
   - Valor: R$ 1.000,00

3. **Registre outra conta** (em outra aba anônima):
   - Nome: Maria Santos
   - Email: maria@test.com
   - Senha: senha123

4. **Faça uma transferência:**
   - Do João para a Maria
   - Valor: R$ 100,00

5. **Consulte o extrato** de ambas as contas

## 📱 Telas Disponíveis

| Rota | Descrição |
|------|-----------|
| `/login` | Tela de login |
| `/register` | Criar nova conta |
| `/dashboard` | Painel principal com saldo |
| `/deposit` | Realizar depósito |
| `/withdraw` | Realizar saque |
| `/transfer` | Fazer transferência |
| `/statement` | Ver extrato detalhado |

## ⚙️ Comandos Úteis

```bash
# Desenvolvimento
npm run dev            # Iniciar servidor (porta 3000)

# Build
npm run build         # Gerar build de produção
npm run preview       # Preview do build

# Logs
tail -f ~/.npm/_logs/*  # Ver logs do NPM
```

## 🔧 Solução de Problemas

### Erro: API não responde

```bash
# Verificar se a API está rodando
curl http://localhost:8000/api/health

# Se não estiver, iniciar:
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-api
php artisan serve
```

### Erro: Token expirado

- Faça logout e login novamente
- Tokens expiram em 60 minutos

### Erro: CORS

A API já está configurada para aceitar requisições de `localhost:3000`.

Se ainda houver problemas, verifique o arquivo `config/cors.php` na API.

## 🎨 Personalização

### Mudar Porta do Frontend

Edite `vite.config.js`:

```javascript
export default defineConfig({
  server: {
    port: 3001  // Nova porta
  }
})
```

### Mudar URL da API

Edite `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: 'http://sua-api.com/api'
})
```

## 📊 Limites Padrão

- **Depósito:** R$ 10.000,00/dia
- **Saque:** R$ 5.000,00/dia
- **Transferência:** R$ 5.000,00/dia

## 🔐 Segurança

- Senhas são hasheadas no backend
- Tokens JWT expiram em 60 minutos
- Todas as operações requerem autenticação
- Validações no frontend e backend

## 📞 Suporte

- **Backend:** [digital-wallet-api/README.md](../digital-wallet-api/README.md)
- **API Docs:** http://localhost:8000/api/documentation

---

**🎉 Tudo pronto! Acesse http://localhost:3000 e comece a usar!**
