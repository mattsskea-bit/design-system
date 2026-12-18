import { story, fitsPage } from '../story.js';

for (const [variant, heading] of [
  ['content', 'Design foundations'], ['media', 'Nordic landscapes'],
  ['statistics', 'Published pages'], ['action', 'Start a new project']
]) {
  it(variant + ' card renders as a single article', () => {
    story('content-cards--' + variant + '-card');
    cy.get('article').should('have.length', 1).and('contain', heading);
    if (variant === 'media') cy.get('article img[alt]').its('0.naturalWidth').should('be.gt', 0);
    if (variant === 'statistics') cy.get('article').should('contain', '24');
    if (variant === 'action') {
      cy.get('article button').click();
      cy.get('article [role=status]').should('contain', 'Action activated');
    }
  });
}

for (const [layout, heading] of [
  ['image-left', 'Image left'], ['image-right', 'Image right'],
  ['text-above', 'Text above image'], ['text-below', 'Text below image'],
  ['overlay', 'Text over image']
]) {
  it('Hero ' + layout + ' fits mobile and activates its action', () => {
    cy.viewport(320, 720);
    story('content--hero-' + layout, 'animate:false');
    cy.get('section h2').should('have.text', heading);
    cy.get('section img[alt]').its('0.naturalWidth').should('be.gt', 0);
    cy.get('section button').click();
    cy.get('section [role=status]').should('contain', 'action activated');
    fitsPage();
  });
}

it('Iframe loads the local document with a restrictive sandbox', () => {
  cy.intercept('GET', '**/media/frame.html*').as('frame');
  story('content--iframe');
  cy.get('.ds-root iframe[title][referrerpolicy=no-referrer]').should('be.visible')
    .and('have.attr', 'sandbox', '');
  cy.wait('@frame').its('response.statusCode').should('eq', 200);
});
