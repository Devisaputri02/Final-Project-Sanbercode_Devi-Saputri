class DirectoryPages {
  clickMenuDirectory() {
    cy.contains('Directory').click();
  }

  typeEmployeeName(employeeName) {
    if (employeeName) {
      cy.get('input[placeholder="Type for hints..."]', { timeout: 10000 })
        .clear()
        .type(employeeName);

      cy.get('.oxd-autocomplete-dropdown')
        .should('be.visible')
        .contains('Rebecca Harmony')
        .click();
    }
  }

  selectJobTitle(jobTitle) {

      cy.get('.oxd-select-text').eq(0).click();
      cy.get('.oxd-select-text-input')
        .should('be.visible')

      cy.contains('QA Engineer')
        .click();
    
  }

  selectLocation(location) {
      cy.get('.oxd-select-text').eq(1).click();
      cy.get('.oxd-select-text-input')
        .should('be.visible')
      cy.contains('Texas R&D')
        .click();
    
  }

  clickSearch() {
    cy.get('button[type="submit"]').contains('Search').click();
  }

  clickReset() {
    cy.get('button[type="reset"]').contains('Reset').click();
    cy.get('.orangehrm-container').should('be.visible');

  }
}

export default new DirectoryPages();
