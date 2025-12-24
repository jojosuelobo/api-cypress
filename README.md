# Tutorial: Testes de API com Cypress

Projeto completo para aprender testes de API usando Cypress e JSONPlaceholder.

---

## 📋 Sobre o Projeto

Este projeto demonstra como criar testes automatizados para APIs REST usando Cypress. Todos os testes usam a API pública do [JSONPlaceholder](https://jsonplaceholder.typicode.com/), que é gratuita e não requer autenticação.

**O que você encontra aqui:**
- ✅ Testes de todos os métodos HTTP (GET, POST, PUT, PATCH, DELETE)
- ✅ Exemplos de validações de API
- ✅ Organização por endpoint
- ✅ Código limpo e comentado

---

## 🚀 Instalação

### Pré-requisitos
- Node.js (versão 14 ou superior)
- npm ou yarn

### Passos

```bash
# 1. Clonar ou baixar o projeto
cd api-cypress

# 2. Instalar dependências
npm install

# 3. Executar testes
npm run test:open  # Interface interativa
npm test           # Modo headless
```

---

## 📁 Estrutura do Projeto

```
cypress/
├── e2e/
│   ├── posts/              # Testes do endpoint /posts
│   │   ├── get-posts.cy.js       # Buscar posts
│   │   ├── create-post.cy.js     # Criar posts
│   │   ├── update-post.cy.js     # Atualizar posts (PUT/PATCH)
│   │   └── delete-post.cy.js     # Deletar posts
│   │
│   ├── comments/           # Testes do endpoint /comments
│   │   └── get-comments.cy.js
│   │
│   └── users/              # Testes do endpoint /users
│       └── get-users.cy.js
│
└── support/
    ├── commands.js         # Comandos customizados (vazio neste projeto)
    └── e2e.js              # Configurações globais
```

---

## 🧪 Métodos HTTP - Exemplos

### GET - Buscar Dados

```javascript
// Buscar lista
cy.request('GET', '/posts').then((response) => {
  expect(response.status).to.eq(200);
  expect(response.body).to.be.an('array');
});

// Buscar por ID
cy.request('GET', '/posts/1').then((response) => {
  expect(response.status).to.eq(200);
  expect(response.body).to.have.property('id', 1);
});

// Query parameters
cy.request('GET', '/posts?userId=1').then((response) => {
  expect(response.status).to.eq(200);
  response.body.forEach(post => {
    expect(post.userId).to.eq(1);
  });
});
```

### POST - Criar Recurso

```javascript
cy.request({
  method: 'POST',
  url: '/posts',
  body: {
    title: 'Novo post',
    body: 'Conteúdo',
    userId: 1
  }
}).then((response) => {
  expect(response.status).to.eq(201);  // 201 = Created
  expect(response.body).to.have.property('id');
});
```

### PUT - Atualizar Completamente

```javascript
cy.request({
  method: 'PUT',
  url: '/posts/1',
  body: {
    id: 1,
    title: 'Título atualizado',
    body: 'Conteúdo atualizado',
    userId: 1
  }
}).then((response) => {
  expect(response.status).to.eq(200);
  expect(response.body.title).to.eq('Título atualizado');
});
```

### PATCH - Atualizar Parcialmente

```javascript
cy.request({
  method: 'PATCH',
  url: '/posts/1',
  body: {
    title: 'Apenas título mudou'
  }
}).then((response) => {
  expect(response.status).to.eq(200);
  expect(response.body.title).to.eq('Apenas título mudou');
});
```

### DELETE - Remover Recurso

```javascript
cy.request('DELETE', '/posts/1').then((response) => {
  expect(response.status).to.be.oneOf([200, 204]);
});
```

---

## 📊 Conceitos Importantes

### Status Codes HTTP

| Status | Nome | Quando usar |
|--------|------|-------------|
| 200 | OK | Requisição bem-sucedida (GET, PUT, PATCH, DELETE) |
| 201 | Created | Recurso criado (POST) |
| 204 | No Content | Sucesso sem conteúdo (DELETE) |
| 404 | Not Found | Recurso não encontrado |

### PUT vs PATCH

**PUT - Substituição completa:**
- Envia TODOS os campos do recurso
- Substitui o recurso completamente
- Campos não enviados podem ser removidos

**PATCH - Atualização parcial:**
- Envia APENAS os campos que deseja alterar
- Outros campos permanecem inalterados
- Mais eficiente para pequenas mudanças

**Exemplo:**
```javascript
// PUT - deve enviar tudo
body: { id: 1, title: 'X', body: 'Y', userId: 1 }

// PATCH - só o que muda
body: { title: 'X' }
```

### Validações Comuns

```javascript
// Status code
expect(response.status).to.eq(200);

// Tipo de dado
expect(response.body).to.be.an('array');
expect(response.body).to.be.an('object');

// Propriedades
expect(response.body).to.have.property('id');
expect(response.body).to.have.property('title', 'Esperado');

// Tamanho
expect(response.body).to.have.length(100);

// Múltiplos valores
expect(response.status).to.be.oneOf([200, 204]);

// Iterar array
response.body.forEach(item => {
  expect(item.userId).to.eq(1);
});
```

---

## ⚙️ Comandos Disponíveis

```bash
# Executar interface interativa
npm run test:open

# Executar todos os testes (headless)
npm test

# Executar testes por endpoint
npm run test:posts      # Apenas testes de /posts
npm run test:comments   # Apenas testes de /comments
npm run test:users      # Apenas testes de /users
```

---

## 🌐 API Usada - JSONPlaceholder

**URL:** https://jsonplaceholder.typicode.com

**Recursos disponíveis:**
- `/posts` - 100 posts
- `/comments` - 500 comentários
- `/users` - 10 usuários
- `/albums` - 100 álbuns
- `/photos` - 5000 fotos
- `/todos` - 200 tarefas

**Importante:** JSONPlaceholder é uma API fake para testes. Os dados não são realmente persistidos.

---

## 📖 Boas Práticas

### Organização
✅ Separar testes por endpoint (posts/, comments/, users/)
✅ Usar nomes descritivos (`Deve retornar lista de posts`)
✅ Um arquivo por tipo de operação (get, create, update, delete)

### Validações
✅ Sempre validar status code
✅ Validar tipo de dado (array, object)
✅ Validar propriedades importantes
✅ Testar casos de sucesso E erro

### Código
✅ Usar variáveis para dados de teste
✅ Evitar dados hardcoded repetidos
✅ Testes independentes (não dependem de ordem)
✅ Comentários quando necessário

---

**Criado para ensinar testes de API com Cypress** 🚀
