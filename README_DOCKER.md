# Larkon - Docker Setup

## Arquivos criados

- `Dockerfile` - Multi-stage build (desenvolvimento + produção)
- `docker-compose.yml` - Orquestração dos containers
- `nginx.conf` - Configuração otimizada para Vue.js SPA
- `.dockerignore` - Arquivos a serem ignorados no build

## Comandos Docker

### Desenvolvimento (com hot reload)

```bash
# Iniciar em modo desenvolvimento
docker-compose up larkon-dev

# Acessar em: http://localhost:5173
```

### Produção (com Nginx)

```bash
# Build e iniciar em modo produção
docker-compose up larkon-prod

# Ou em background
docker-compose up -d larkon-prod

# Acessar em: http://localhost:8080
```

### Comandos úteis

```bash
# Build apenas
docker-compose build

# Parar containers
docker-compose down

# Ver logs
docker-compose logs -f

# Rebuild forçado
docker-compose up --build larkon-prod

# Remover tudo (containers, volumes, imagens)
docker-compose down -v --rmi all
```

## Estrutura

**Desenvolvimento:**
- Node.js Alpine
- Hot reload habilitado
- Volumes montados para desenvolvimento local
- Porta: 5173

**Produção:**
- Nginx Alpine (leve e rápido)
- Build otimizado
- Compressão Gzip habilitada
- Cache de assets estáticos
- Porta: 8080

## Notas importantes

- O build usa `--legacy-peer-deps` para resolver o conflito do apexcharts
- O nginx está configurado para suportar Vue Router (SPA routing)
- Health check disponível em `/health`
