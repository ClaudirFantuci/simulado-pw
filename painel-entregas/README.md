# Painel de Entregas

Projeto base do Simulado do 3º Trimestre de Programação Web.

## Requisitos

- Java 17 ou superior
- MySQL rodando em `localhost:3306` (usuário `root`; se tiver senha, defina a variável `DB_PASSWORD`)
- Node.js 18 ou superior

O banco `painel_entregas` é criado automaticamente na primeira execução, já com usuários e entregas de exemplo.

## Como executar

Backend (porta 8081):

```
cd backend
./mvnw spring-boot:run
```

No Windows: `mvnw.cmd spring-boot:run`

Frontend (porta 3000):

```
cd frontend
npm install
npm start
```

## Usuários de exemplo

| Perfil    | Email               | Senha    |
|-----------|---------------------|----------|
| ADMIN     | admin@entregas.com  | admin123 |
| ATENDENTE | ana@entregas.com    | ana123   |
| ATENDENTE | bruno@entregas.com  | bruno123 |

## Endpoints

| Método | Rota                          | Descrição                              |
|--------|-------------------------------|----------------------------------------|
| POST   | /autenticacao/login           | Login (retorna JWT e cookie de refresh)|
| POST   | /autenticacao/refresh         | Renova o access token                  |
| POST   | /autenticacao/logout          | Revoga o refresh token                 |
| GET    | /entrega                      | Entregas do usuário logado             |
| GET    | /entrega/todas                | Entregas de todos (visão ADMIN)        |
| GET    | /entrega/{id}                 | Busca uma entrega                      |
| POST   | /entrega                      | Cadastra entrega                       |
| PUT    | /entrega                      | Altera entrega                         |
| PATCH  | /entrega/{id}/status?status=  | Avança o status (PENDENTE → EM_ROTA → ENTREGUE) |
| DELETE | /entrega/{id}                 | Remove entrega                         |
| GET/POST/DELETE | /usuario             | Manutenção de usuários                 |
| GET/POST | /perfil                     | Manutenção de perfis                   |
