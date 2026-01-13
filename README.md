# 🚀 Bleach API - Node.js + PostgreSQL

**Descrição:**  
API backend para gerenciamento de personagens, clans, gotei, zanpakutou, shikai e bankai do universo Bleach. Estruturada com Node.js, Express e PostgreSQL, pronta para ser escalável e containerizada com Docker.

![License](https://img.shields.io/badge/License-MIT-green)
![Node.js](https://img.shields.io/badge/Node.js-20.5.1-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-blue)
![Docker](https://img.shields.io/badge/Docker-yes-blue)

---

## 🛠️ Tecnologias

- Node.js 20.5.1  
- Express  
- PostgreSQL 16  
- Docker & Docker Compose  
- JWT Authentication  
- Nodemon (desenvolvimento)  

---

## 🏗️ Arquitetura e Funcionalidades

O sistema segue uma **arquitetura MVC** com separação clara de responsabilidades:

- **Controllers:** Gerenciam a lógica das rotas (`CharacterController`, `ClanController`, etc.)  
- **Repositories:** Interagem diretamente com o banco de dados (CRUD + Queries especializadas)  
- **Middleware:** Autenticação JWT, autorização de roles, validação de IDs  
- **Routes:** Mapeiam endpoints RESTful com proteção de acesso quando necessário  
- **Utils:** Mensagens de erro/sucesso padronizadas e geração de tokens  

**Funcionalidades principais:**

- CRUD completo para personagens, clans, gotei, shikai, bankai e zanpakutou  
- Filtros avançados (por gotei, clan, raça)  
- Autenticação JWT e autorização baseada em roles  
- Respostas padronizadas para erros e sucesso  
- Estrutura pronta para escalabilidade e manutenção  

---

## ⚡ Início Rápido

### Pré-requisitos

- [Docker](https://www.docker.com/get-started) >= 20  
- [Docker Compose](https://docs.docker.com/compose/install/) >= 2  

---

### 1️⃣ Rodando com Docker

1. Clone o repositório:

```bash
git clone https://github.com/usuario/bleach-api.git
cd bleach-api
```

2. Crie o arquivo `.env` com as variáveis do projeto (opcional, os valores padrão do Docker Compose serão usados):

```bash
# .env
NODE_ENV=development
CHOKIDAR_USEPOLLING=true
DB_USER=postgres
DB_PASSWORD=admin13
DATABASE=Bleach_DB
DB_HOST=db
DB_PORT=5432
JWT_SECRET=banana_frita
```

3. Build e start dos containers:

```bash
docker-compose up --build
```

> ✅ O container `app` irá esperar o `db` subir antes de iniciar a API (via `wait-for-it.sh`).

4. API disponível em:

```
http://localhost:3000
```

---

### 2️⃣ Estrutura de Pastas

```
bleach-api/
├─ src/
│  ├─ app.js                 # Configuração do Express
│  ├─ routes/                # Rotas da API
│  ├─ controllers/           # Lógica de cada recurso
│  ├─ repositories/          # CRUD e queries
│  ├─ middleware/            # JWT, autorização, validação
│  └─ utils/                 # Mensagens, tokens e códigos de erro
├─ wait-for-it.sh            # Script para aguardar DB
├─ package.json
├─ package-lock.json
├─ README.md
└─ docker-compose.yml
```

---

### 3️⃣ Comandos úteis no Docker

- **Rodar API em desenvolvimento (hot reload):**

```bash
docker-compose up --build
```

- **Parar containers:**

```bash
docker-compose down
```

- **Acessar o container do app:**

```bash
docker exec -it bleach-api_app_1 bash
```

- **Acessar o banco de dados Postgres:**

```bash
docker exec -it bleach-api_db_1 psql -U postgres -d Bleach_DB
```

---

## 💻 Exemplos de Uso da API

### Criar um personagem

```bash
POST /characters
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "name": "Ichigo Kurosaki",
  "status": "alive",
  "clans_id": 1,
  "gotei_id": 2,
  "races": [1, 2]
}
```

### Consultar todos personagens (com filtros opcionais)

```bash
GET /characters?raceId=1&clansId=1&goteiId=2
```

### Atualizar personagem

```bash
PUT /characters/1
Authorization: Bearer <TOKEN>
Content-Type: application/json

{
  "status": "inactive"
}
```

### Deletar personagem

```bash
DELETE /characters/1
Authorization: Bearer <TOKEN>
```

---

## 🤝 Contribuição

1. Fork do projeto
2. Criar uma branch para sua feature:

```bash
git checkout -b minha-feature
```

3. Commit das alterações:

```bash
git commit -m "Adiciona feature X"
```

4. Push para o repositório remoto e abrir Pull Request.

> 🔧 Mantenha as mensagens de commit claras e concisas.

---

## 📝 Roadmap Futuro

- Dockerização completa já implementada  
- CI/CD automatizado  
- Testes unitários e integração  
- Documentação Swagger / OpenAPI  

---

## 📄 Licença

MIT License © 2026  
Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

### 🎉 Observações finais

- Todos os endpoints seguem RESTful padrão  
- Autenticação JWT com roles (`admin` / `user`)  
- Filtros avançados disponíveis para listagens  
- Container Docker garante ambiente idêntico em qualquer máquina  

