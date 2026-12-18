import { story } from '../story.js';

const feedback = name => story('feedback-components--' + name);

it('Dialog supports tab navigation and restores focus after confirmation', () => {
  feedback('dialog');
  cy.get('[aria-haspopup=dialog]').click();
  cy.get('dialog[open]').should('be.visible');
  cy.focused().should('have.text', 'Cancel');
  cy.press(Cypress.Keyboard.Keys.TAB);
  cy.focused().should('have.text', 'Confirm').click();
  cy.get('dialog').should('not.have.attr', 'open');
  cy.get('[aria-haspopup=dialog]').should('have.focus');
});

it('Alerts expose severity and move focus on dismissal', () => {
  feedback('alerts');
  cy.get('.ds-root [role=status]').should('have.length', 3);
  cy.get('[role=alert]').should('contain', 'Error');
  cy.get('button[aria-label="Dismiss error message"]').click();
  cy.get('.ds-root [role=alert]').should('not.exist');
  cy.focused().should('have.attr', 'aria-label', 'Dismiss warning message');
});

it('Tabs activate the corresponding panel with ArrowRight', () => {
  feedback('tabs');
  cy.get('[role=tab]').first().focus();
  cy.press(Cypress.Keyboard.Keys.RIGHT);
  cy.get('[role=tab]').eq(1).should('have.focus').and('have.attr', 'aria-selected', 'true');
  cy.get('[role=tabpanel]:visible').should('have.length', 1).and('contain', 'metadata');
});

it('Accordion opens the second section from its summary', () => {
  feedback('accordion');
  cy.get('details summary').eq(1).click();
  cy.get('details').eq(1).find('p').should('be.visible');
});

it('Loading spinner provides a readable status', () => {
  feedback('spinner');
  cy.get('.ds-root [role=status]').should('be.visible').and('contain', 'Loading');
});
