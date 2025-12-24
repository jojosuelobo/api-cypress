/**
 * Testes para buscar comentários (GET)
 * Endpoint: https://jsonplaceholder.typicode.com/comments
 */

describe('GET /comments', () => {

  it('Deve retornar a lista de comentários', () => {
    cy.request('GET', '/comments').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');
      expect(response.body.length).to.be.greaterThan(0);
    });
  });

  it('Deve retornar um comentário específico', () => {
    cy.request('GET', '/comments/1').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('id', 1);
      expect(response.body).to.have.property('email');
      expect(response.body).to.have.property('body');
    });
  });

  it('Deve buscar comentários de um post específico', () => {
    cy.request('GET', '/comments?postId=1').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');

      // Verificar que todos os comentários são do post 1
      response.body.forEach(comment => {
        expect(comment.postId).to.eq(1);
      });
    });
  });

  it('Deve buscar comentários usando nested resource', () => {
    cy.request('GET', '/posts/1/comments').then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body).to.be.an('array');

      // Todos os comentários devem ser do post 1
      response.body.forEach(comment => {
        expect(comment.postId).to.eq(1);
      });
    });
  });
});
