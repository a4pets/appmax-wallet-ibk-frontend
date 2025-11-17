# 🎯 Setup Completo - Digital Wallet IBK Frontend

Guia definitivo para rodar o frontend em qualquer ambiente.

## 📋 Índice

- [Local (npm)](#local-npm)
- [Docker - Produção](#docker---produção)
- [Docker - Desenvolvimento](#docker---desenvolvimento)
- [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Troubleshooting](#troubleshooting)

---

## 🏠 Local (npm)

### Pré-requisitos

- Node.js 20+
- npm 10+

### Instalação

```bash
# 1. Instalar dependências
npm install

# 2. Configurar ambiente
cp .env.example .env

# 3. Iniciar
npm run dev
```

**Acesso:** http://localhost:3000

### Comandos

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Limpar node_modules
rm -rf node_modules && npm install
```

---

## 🐳 Docker - Produção

### Quick Start

```bash
# Build e start
docker compose up -d

# Verificar logs
docker compose logs -f

# Parar
docker compose down
```

**Acesso:** http://localhost:3000

### Build Manual

```bash
# Build da imagem
docker compose build

# Rebuild sem cache
docker compose build --no-cache

# Start
docker compose up -d
```

### Verificação

```bash
# Status dos containers
docker compose ps

# Logs em tempo real
docker compose logs -f frontend

# Entrar no container
docker compose exec frontend sh

# Ver arquivos servidos
docker compose exec frontend ls -la /usr/share/nginx/html
```

---

## 🔧 Docker - Desenvolvimento

### Com Hot Reload

```bash
# Iniciar modo dev
docker compose --profile dev up -d frontend-dev

# Ver logs
docker compose logs -f frontend-dev

# Parar
docker compose --profile dev down
```

**Acesso:** http://localhost:3001

### Vantagens

✅ Hot reload (mudanças em tempo real)
✅ Volume mounted (código no host)
✅ Não precisa rebuild
✅ Debug fácil

### Entrar no Container

```bash
# Shell interativo
docker compose exec frontend-dev sh

# Rodar comandos npm
docker compose exec frontend-dev npm run build
docker compose exec frontend-dev npm install axios
```

---

## ⚙️ Variáveis de Ambiente

### Arquivo .env

```env
# URL da API Backend
VITE_API_URL=http://localhost:8000/api

# Nome da aplicação
VITE_APP_NAME=Digital Wallet IBK

# Versão
VITE_APP_VERSION=1.0.0

# Porta do servidor dev
VITE_PORT=3000
```

### Ambientes Diferentes

#### Desenvolvimento Local
```env
VITE_API_URL=http://localhost:8000/api
```

#### Docker Local (API também no Docker)
```env
VITE_API_URL=http://api:8000/api
```

#### Docker Local (API no host)
```env
VITE_API_URL=http://host.docker.internal:8000/api
```

#### Produção
```env
VITE_API_URL=https://api.seudominio.com/api
```

### Usando no Código

```javascript
// Acessar variáveis de ambiente
const apiUrl = import.meta.env.VITE_API_URL
const appName = import.meta.env.VITE_APP_NAME
const version = import.meta.env.VITE_APP_VERSION
```

---

## 🔗 Integrando Frontend + Backend

### Ambos Locais (Recomendado para Dev)

**Terminal 1 - Backend:**
```bash
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-api
php artisan serve
# Roda em http://localhost:8000
```

**Terminal 2 - Frontend:**
```bash
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-ibk-front
npm run dev
# Roda em http://localhost:3000
```

**.env do Frontend:**
```env
VITE_API_URL=http://localhost:8000/api
```

### Ambos no Docker

**1. Criar rede compartilhada:**
```bash
docker network create wallet-network
```

**2. Backend:**
```bash
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-api
docker compose up -d
```

**3. Frontend (.env):**
```env
VITE_API_URL=http://api:8000/api
```

**4. Frontend (docker-compose.yml):**
```yaml
networks:
  wallet-network:
    external: true
```

**5. Start:**
```bash
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-ibk-front
docker compose up -d
```

### Frontend Docker + Backend Local

**.env do Frontend:**
```env
VITE_API_URL=http://host.docker.internal:8000/api
```

**Ou use network host:**
```bash
docker compose up --network host
```

---

## 🛠️ Troubleshooting

### Problema: API não responde

**Verificar se a API está rodando:**
```bash
curl http://localhost:8000/api/health
```

**Se não estiver, iniciar:**
```bash
cd /Users/osvaldobispo/www/teste-appmax/digital-wallet-api
php artisan serve
```

### Problema: Erro de CORS

**No backend Laravel, verifique `config/cors.php`:**
```php
'allowed_origins' => ['http://localhost:3000'],
```

**Ou permita todos (apenas dev):**
```php
'allowed_origins' => ['*'],
```

### Problema: Porta 3000 em uso

**Opção 1 - Mudar porta no .env:**
```env
VITE_PORT=3001
```

**Opção 2 - Matar processo:**
```bash
# Ver o que está usando
lsof -i :3000

# Matar processo
kill -9 <PID>
```

### Problema: Build falha

**Limpar e reinstalar:**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

**Docker - rebuild sem cache:**
```bash
docker compose down
docker compose build --no-cache
docker compose up -d
```

### Problema: Token expira rápido

Tokens JWT expiram em 60 minutos. Para aumentar, edite no backend:

```env
# digital-wallet-api/.env
JWT_TTL=1440  # 24 horas
```

### Problema: Hot reload não funciona no Docker

Adicione no `docker-compose.yml`:

```yaml
frontend-dev:
  environment:
    - CHOKIDAR_USEPOLLING=true
```

### Problema: Imagem Docker muito grande

A imagem final usa multi-stage build e é otimizada (~50MB).

Se ainda estiver grande, verifique:

```bash
# Ver tamanho
docker images | grep wallet-frontend

# Limpar imagens antigas
docker image prune -a
```

---

## 📊 Portas Usadas

| Serviço | Porta | URL |
|---------|-------|-----|
| Frontend Dev (Local) | 3000 | http://localhost:3000 |
| Frontend Dev (Docker) | 3001 | http://localhost:3001 |
| Frontend Prod (Docker) | 3000 | http://localhost:3000 |
| Backend API | 8000 | http://localhost:8000 |

---

## 🎯 Cenários Comuns

### 1. Desenvolvedor Full-Stack (Ambos Locais)

```bash
# Terminal 1 - API
cd digital-wallet-api
php artisan serve

# Terminal 2 - Frontend
cd digital-wallet-ibk-front
npm run dev
```

### 2. Frontend Dev + Backend Dockerizado

```bash
# API no Docker
cd digital-wallet-api
docker compose up -d

# Frontend local
cd digital-wallet-ibk-front
# .env: VITE_API_URL=http://localhost:8000/api
npm run dev
```

### 3. Tudo no Docker (Isolado)

```bash
# Backend
cd digital-wallet-api
docker compose up -d

# Frontend
cd digital-wallet-ibk-front
docker compose up -d
```

### 4. Deploy Produção

```bash
# Build
docker compose build

# Tag
docker tag digital-wallet-frontend registry.com/wallet-frontend:v1.0

# Push
docker push registry.com/wallet-frontend:v1.0

# No servidor
docker pull registry.com/wallet-frontend:v1.0
docker run -d -p 80:80 \
  -e VITE_API_URL=https://api.production.com/api \
  registry.com/wallet-frontend:v1.0
```

---

## 🔐 Checklist de Produção

Antes de fazer deploy em produção:

- [ ] Variáveis de ambiente configuradas
- [ ] URL da API atualizada para produção
- [ ] CORS configurado no backend
- [ ] HTTPS habilitado
- [ ] Security headers configurados (já inclusos no nginx.conf)
- [ ] Build testado localmente
- [ ] Backup configurado
- [ ] Monitoramento configurado
- [ ] DNS apontando corretamente
- [ ] Certificado SSL válido

---

## 📚 Recursos Adicionais

- **README.md** - Documentação geral
- **DOCKER.md** - Guia completo de Docker
- **QUICKSTART.md** - Início rápido
- **ENTREGA.md** - Resumo da entrega

---

**✅ Todos os cenários cobertos! Escolha o que funciona melhor para você.**
