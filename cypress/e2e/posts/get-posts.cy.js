/**
 * Testes para buscar posts (GET)
 * Endpoint: https://jsonplaceholder.typicode.com/posts
 */

describe('GET /posts', () => {

  it('Deve retornar a lista de posts', () => {
    cy.request('GET', '/posts').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      expect(response.body).to.have.length(100);
    });
  });

  it('Deve retornar um post específico', () => {
    cy.request('GET', '/posts/1').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('object');
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('title');
      expect(response.body).to.have.property('body');
    });
  });

  it('Deve retornar erro 404 para post inexistente', () => {
    cy.request({
      method: 'GET',
      url: '/posts/999',
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it('Deve buscar posts de um usuário específico', () => {
    cy.request('GET', '/posts?userId=1').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');

      // Verificar que todos os posts são do usuário 1
      response.body.forEach(post => {
        expect(post.userId).to.eq(1);
      });
    });
  });
});
