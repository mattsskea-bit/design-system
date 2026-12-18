import { story } from '../story.js';

const control = (name, args) => story('forms-controls--' + name, args);

for (const [id, type, value] of [
  ['text', 'text', 'Sample'], ['email', 'email', 'demo@example.test'],
  ['password', 'password', 'sample'], ['telephone', 'tel', '123'],
  ['website', 'url', 'https://example.test'], ['search', 'search', 'Grid'],
  ['number-input', 'number', '42'], ['date-input', 'date', '2026-02-01'],
  ['time', 'time', '12:30'], ['date-time', 'datetime-local', '2026-02-01T12:30'],
  ['month', 'month', '2026-02'], ['week', 'week', '2026-W03'],
  ['colour', 'color', '#087e68'], ['range', 'range', '50']
]) {
  it('Native ' + type + ' input has a label and receives focus', () => {
    story('forms-inputs--' + id);
    const field = () => cy.get('.ds-root input[type="' + type + '"]');
    field().should('be.visible').should(input => expect(input[0].labels).to.have.length(1));
    field().focus().should('have.focus');
    if (type === 'color') field().should('have.value', value);
    else if (type === 'range') {
      cy.press(Cypress.Keyboard.Keys.RIGHT);
      field().should('have.value', '51');
    } else {
      if (type === 'number') field().clear();
      field().type(value);
      field().should('have.value', value);
    }
  });
}

it('Button activates and reports the selection', () => {
  control('button');
  cy.contains('button', 'Continue').click();
  cy.get('.ds-root [role=status]').should('contain', 'Selected: Continue');
});

it('Loading button prevents activation', () => {
  control('button', 'loading:true');
  cy.get('button[aria-busy=true]').should('be.disabled');
});

it('Textarea updates its live count', () => {
  control('textarea');
  cy.get('textarea').type('Demo');
  cy.contains('4 / 200 characters').should('be.visible');
});

it('Select changes project type', () => {
  control('select');
  cy.get('select').select('CMS').should('have.value', 'CMS');
});

it('Checkboxes allow independent selections', () => {
  control('checkboxes');
  cy.get('input[type=checkbox]').eq(1).check();
  cy.get('input:checked').should('have.length', 2);
});

it('Radios transfer selection', () => {
  control('radios');
  cy.get('input[type=radio]').eq(1).check();
  cy.get('input[type=radio]').first().should('not.be.checked');
});

it('Switch toggles with Space', () => {
  control('switch');
  cy.get('[role=switch]').should('be.checked').focus().type(' ');
  cy.get('[role=switch]').should('not.be.checked');
});

it('Progress exposes completion', () => {
  control('progress');
  cy.get('progress').should('have.attr', 'value', '72');
});

it('Indeterminate progress omits completion', () => {
  control('progress', 'state:indeterminate');
  cy.get('progress').should('not.have.attr', 'value');
});

it('Validation recovers from invalid submission and reset', () => {
  control('validation');
  cy.get('button[type=submit]').click();
  cy.get('input[type=email]').should('have.attr', 'aria-invalid', 'true');
  cy.get('input[type=email]').type('demo@example.test');
  cy.get('input[type=text]').type('Demo');
  cy.get('button[type=submit]').click();
  cy.get('form [role=status]').should('contain', 'Valid!');
  cy.get('button[type=reset]').click();
  cy.get('form [aria-invalid=true]').should('not.exist');
  cy.get('form [role=status]').should('be.empty');
});

for (const [name, files] of [['single-file', ['one.pdf']], ['multiple-files', ['one.pdf', 'two.pdf']]]) {
  it(name + ' displays synthetic filenames and clears the selection', () => {
    control(name);
    cy.get('input[type=file]').selectFile(files.map(fileName => ({
      fileName, contents: Cypress.Buffer.from('%PDF-1.4'), mimeType: 'application/pdf'
    })));
    cy.get('.ds-root [role=status]').should('have.text', files.join(', '));
    cy.contains('button', 'Clear selection').click();
    cy.get('input[type=file]').should('have.value', '');
    cy.get('.ds-root [role=status]').should('contain', 'No file selected');
  });
}
