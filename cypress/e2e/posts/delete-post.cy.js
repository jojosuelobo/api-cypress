/**
 * Testes para deletar posts (DELETE)
 * Endpoint: https://jsonplaceholder.typicode.com/posts/:id
 */

describe('DELETE /posts/:id', () => {

  it('Deve deletar um post', () => {
    cy.request('DELETE', '/posts/1').then((response) => {
      expect(response.status).to.eq(200);
    });
  });

  it('Deve retornar sucesso ao deletar', () => {
    cy.request({
      method: 'DELETE',
      url: '/posts/1'
    }).then((response) => {
      expect(response.status).to.be.oneOf([200, 204]);
    });
  });

  it('Workflow completo: criar e deletar', () => {
    // Criar post
    cy.request('POST', '/posts', {
      title: 'Post para deletar',
      body: 'Será removido',
      userId: 1
    }).then((createResponse) => {
      expect(createResponse.status).to.eq(201);
      const postId = createResponse.body.id;

      // Deletar o post criado
      cy.request('DELETE', `/posts/${postId}`).then((deleteResponse) => {
        expect(deleteResponse.status).to.be.oneOf([200, 204]);
      });
    });
  });
});
