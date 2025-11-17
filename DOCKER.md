# 🐳 Docker - Digital Wallet Frontend

Documentação completa para executar o frontend com Docker.

## 🚀 Quick Start

### Produção (com Build)

```bash
# Build e start
docker compose up -d

# Acessar
http://localhost:3000
```

### Desenvolvimento (Hot Reload)

```bash
# Start em modo dev
docker compose --profile dev up -d frontend-dev

# Acessar
http://localhost:3001
```

## 📋 Comandos Docker

### Produção

```bash
# Build da imagem
docker compose build

# Iniciar
docker compose up -d

# Ver logs
docker compose logs -f

# Parar
docker compose down

# Rebuild completo
docker compose down && docker compose build --no-cache && docker compose up -d
```

### Desenvolvimento

```bash
# Iniciar modo dev (com hot reload)
docker compose --profile dev up -d frontend-dev

# Ver logs em tempo real
docker compose logs -f frontend-dev

# Parar
docker compose --profile dev down

# Entrar no container
docker compose exec frontend-dev sh
```

## 🗂️ Estrutura Docker

### Dockerfile (Multi-stage)

```dockerfile
# Build stage - Compila o Vue.js
FROM node:20-alpine AS build

# Production stage - Serve com Nginx
FROM nginx:alpine
```

**Vantagens:**
- Imagem final pequena (~50MB)
- Nginx otimizado para servir SPA
- Cache de assets configurado
- Gzip habilitado

### docker-compose.yml

Dois serviços disponíveis:

1. **frontend** (produção)
   - Porta: 3000
   - Build com Nginx
   - Otimizado para produção

2. **frontend-dev** (desenvolvimento)
   - Porta: 3001
   - Hot reload
   - Volume mounted
   - Profile: `dev`

## ⚙️ Configuração

### Variáveis de Ambiente

Edite `.env`:

```env
VITE_API_URL=http://localhost:8000/api
VITE_APP_NAME=Digital Wallet IBK
VITE_APP_VERSION=1.0.0
VITE_PORT=3000
```

**Em produção Docker:**
```env
VITE_API_URL=http://api:8000/api  # Se API também no Docker
```

### Nginx Configuration

O arquivo `nginx.conf` configura:
- ✅ SPA routing (todas rotas → index.html)
- ✅ Gzip compression
- ✅ Cache de assets estáticos
- ✅ Security headers
- ✅ No cache do index.html

## 🔗 Integração com Backend

### Ambos no Docker

Crie uma rede compartilhada:

```yaml
# docker-compose.yml (frontend)
networks:
  wallet-network:
    external: true

# docker-compose.yml (backend)
networks:
  wallet-network:
    external: true
```

Atualize `.env`:
```env
VITE_API_URL=http://api:8000/api
```

### Backend Local + Frontend Docker

Use `host.docker.internal`:

```env
VITE_API_URL=http://host.docker.internal:8000/api
```

Ou use a rede do Docker:
```bash
docker compose up --network host
```

## 📊 Portas

| Serviço | Porta Host | Porta Container |
|---------|------------|-----------------|
| Produção | 3000 | 80 |
| Desenvolvimento | 3001 | 3000 |

## 🔍 Verificação

### Health Check

```bash
# Verificar se está rodando
curl http://localhost:3000

# Ver logs
docker compose logs frontend

# Inspecionar container
docker compose exec frontend sh
```

### Debug

```bash
# Ver todas as variáveis de ambiente
docker compose exec frontend-dev env

# Ver arquivos build
docker compose exec frontend ls -la /usr/share/nginx/html

# Testar nginx config
docker compose exec frontend nginx -t
```

## 🎯 Profiles

Use profiles para ambientes diferentes:

```bash
# Apenas produção
docker compose up -d

# Apenas desenvolvimento
docker compose --profile dev up -d

# Ambos
docker compose --profile dev up -d frontend frontend-dev
```

## 🛠️ Troubleshooting

### Build falha

```bash
# Limpar cache do Docker
docker system prune -a

# Rebuild sem cache
docker compose build --no-cache
```

### Porta em uso

```bash
# Verificar o que está usando a porta
lsof -i :3000

# Mudar porta no .env
VITE_PORT=3002
```

### API não responde

**Verificar URL da API:**
```bash
# Dentro do container
docker compose exec frontend-dev env | grep VITE_API_URL
```

**Testar conexão:**
```bash
# Do container para a API
docker compose exec frontend-dev wget -O- http://localhost:8000/api/health
```

### Hot reload não funciona

Para macOS/Windows, pode ser necessário:

```yaml
# docker-compose.yml
frontend-dev:
  environment:
    - CHOKIDAR_USEPOLLING=true
```

## 📦 Deploy

### Build para Produção

```bash
# Local
npm run build

# Docker
docker compose build frontend
```

### Publicar Imagem

```bash
# Tag
docker tag digital-wallet-frontend:latest seu-registry/wallet-frontend:v1.0.0

# Push
docker push seu-registry/wallet-frontend:v1.0.0
```

### Deploy em Servidor

```bash
# Pull da imagem
docker pull seu-registry/wallet-frontend:v1.0.0

# Run
docker run -d -p 3000:80 \
  -e VITE_API_URL=https://api.seudominio.com/api \
  seu-registry/wallet-frontend:v1.0.0
```

## 🔐 Segurança

### Security Headers (já configurados)

- X-Frame-Options: SAMEORIGIN
- X-Content-Type-Options: nosniff
- X-XSS-Protection: 1; mode=block

### HTTPS

Para produção, use um proxy reverso como Traefik ou Nginx Proxy Manager:

```yaml
# docker-compose.yml
frontend:
  labels:
    - "traefik.enable=true"
    - "traefik.http.routers.frontend.rule=Host(`wallet.seudominio.com`)"
    - "traefik.http.routers.frontend.tls.certresolver=letsencrypt"
```

## 📈 Performance

### Otimizações Aplicadas

1. **Multi-stage build** - Imagem final pequena
2. **Gzip compression** - Arquivos comprimidos
3. **Cache de assets** - 1 ano para JS/CSS/imagens
4. **No cache HTML** - Sempre atualizado
5. **Alpine Linux** - Imagem base mínima

### Métricas

- **Imagem build:** ~500MB
- **Imagem final:** ~50MB
- **Tempo de build:** ~2-3 minutos
- **Tempo de start:** ~2 segundos

## 🔄 CI/CD

Exemplo de workflow:

```yaml
# .github/workflows/deploy.yml
name: Deploy Frontend

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Build Docker image
        run: docker compose build

      - name: Push to registry
        run: docker push seu-registry/wallet-frontend:latest

      - name: Deploy
        run: |
          ssh user@servidor "docker pull seu-registry/wallet-frontend:latest"
          ssh user@servidor "docker compose up -d"
```

## 📚 Recursos

- **Dockerfile:** Build multi-stage otimizado
- **docker-compose.yml:** Orquestração completa
- **nginx.conf:** Configuração Nginx para SPA
- **.dockerignore:** Ignora arquivos desnecessários
- **.env:** Variáveis de configuração

---

**🐳 Docker configurado e pronto para uso!**
