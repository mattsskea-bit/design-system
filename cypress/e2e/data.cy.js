import { story, fitsPage } from '../story.js';

const table = () => story('data-table-and-pagination--table-pagination');
const search = () => cy.get('input[type=search]');
const rows = () => cy.get('[role=region] tbody tr');

it('Table changes page size and keeps wide rows within its region', () => {
  cy.viewport(320, 720);
  table();
  cy.get('[role=region] table caption').should('contain', 'Sample projects');
  rows().should('have.length', 10);
  for (const size of [5, 20]) {
    cy.get('select').select(String(size));
    rows().should('have.length', size);
  }
  fitsPage();
});

it('Search finds a project beyond the current page and resets pagination', () => {
  table();
  cy.contains('nav button', 'Next').click();
  search().type('project 100');
  rows().should('have.length', 1).and('contain', 'Project 100');
  cy.get('nav [aria-current=page]').should('have.text', '1');
});

it('Empty results recover when search is cleared', () => {
  table();
  search().type('unmatched');
  rows().should('not.exist');
  cy.get('.ds-root [role=status]').should('contain', 'No projects');
  search().clear();
  cy.get('.ds-root [role=status]').should('contain', 'of 100 projects');
});

it('Pagination preserves focus and disables boundary controls', () => {
  story('data-table-and-pagination--pagination');
  cy.contains('nav button', 'Previous').should('be.disabled');
  cy.contains('nav button', 'Next').click();
  cy.focused().should('have.text', 'Next');
  cy.get('[aria-current=page]').should('have.text', '2');
  cy.get('button[aria-label="Page 10"]').click();
  cy.contains('nav button', 'Next').should('be.disabled');
  cy.contains('nav button', 'Previous').click();
  cy.get('[aria-current=page]').should('have.text', '9');
});
