import { story, fitsPage } from '../story.js';

it('Body renders the heading hierarchy', () => {
  story('foundations-layout-and-tokens--body-and-tokens');
  cy.get('.ds-root h1').should('contain', 'Page heading');
  cy.get('.ds-root h2 + h3').should('be.visible');
});

it('Grid stacks on mobile and shares rows on desktop', () => {
  cy.viewport(320, 720);
  story('foundations-layout-and-tokens--grid');
  const columns = () => cy.get('.ds-grid > .ds-col');
  columns().should(cells => expect(cells[2].offsetTop).to.be.greaterThan(cells[1].offsetTop));
  fitsPage();
  cy.viewport(1440, 900);
  columns().should(cells => expect(cells[2].offsetTop).to.equal(cells[1].offsetTop));
});

it('Header exposes navigation on desktop and collapses on mobile', () => {
  cy.viewport(1440, 900);
  story('navigation--header');
  cy.get('header nav a').first().should('be.visible');
  cy.viewport(375, 750);
  cy.get('header button').should('have.attr', 'aria-expanded', 'false');
  cy.get('header button').click();
  cy.get('header nav a').first().should('be.visible');
  fitsPage();
});

it('Burger menu returns keyboard focus on Escape', () => {
  cy.viewport(375, 750);
  story('navigation-burger-menu--responsive-menu');
  cy.get('button[aria-expanded]').click();
  cy.get('nav a').first().should('be.visible').focus();
  cy.press(Cypress.Keyboard.Keys.ESC);
  cy.focused().should('have.attr', 'aria-expanded', 'false');
  cy.get('nav').should('not.be.visible');
});

it('Footer links are reachable in order', () => {
  story('navigation--footer');
  cy.get('footer nav a').first().focus();
  cy.press(Cypress.Keyboard.Keys.TAB);
  cy.get('footer nav a').eq(1).should('have.focus');
});

it('Link exposes a keyboard-focusable destination', () => {
  story('navigation--link');
  cy.get('a.ds-link').focus().should('have.focus').and('have.attr', 'href', '#forms');
});

it('Breadcrumbs identify the current page after ancestor links', () => {
  story('navigation--breadcrumbs');
  cy.get('nav ol a').first().should('be.visible');
  cy.get('nav li:last-child [aria-current=page]').should('be.visible');
});

it('Toolbar switches the same story from light to dark and back', () => {
  cy.visit('/?path=/story/navigation--link');
  const preview = theme => cy.get('#storybook-preview-iframe').should(frame => {
    expect(frame[0].contentDocument.querySelector('.demo-preview').dataset.theme).to.equal(theme);
  });
  preview('light');
  cy.get('button[aria-label*="Nordic Teal"]').click();
  cy.contains('Midnight Teal').click();
  preview('dark');
  cy.get('button[aria-label*="Midnight Teal"]').click();
  cy.contains('Nordic Teal').click();
  preview('light');
});
