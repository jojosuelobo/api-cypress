/**
 * Testes para buscar usuários (GET)
 * Endpoint: https://jsonplaceholder.typicode.com/users
 */

describe('GET /users', () => {

  it('Deve retornar a lista de usuários', () => {
    cy.request('GET', '/users').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      expect(response.body).to.have.length.of.at.least(1);
    });
  });

  it('Deve retornar um usuário específico', () => {
    cy.request('GET', '/users/1').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('name');
      expect(response.body).to.have.property('email');
      expect(response.body).to.have.property('username');
    });
  });

  it('Deve buscar posts de um usuário', () => {
    cy.request('GET', '/users/1/posts').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');

      // Verificar que todos os posts são do usuário 1
      response.body.forEach(post => {
        expect(post.userId).to.eq(1);
      });
    });
  });
});
