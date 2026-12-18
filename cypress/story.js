export function story(id, args = '') {
  cy.visit('/iframe.html', { qs: { viewMode: 'story', id, args } });
  cy.get('#storybook-root .demo-preview').should('be.visible');
}

export function fitsPage() {
  cy.document().its('documentElement').should(page => {
    expect(page.scrollWidth).to.be.at.most(page.clientWidth);
  });
}
