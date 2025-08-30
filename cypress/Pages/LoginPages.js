class LoginPages {
  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  }

  fillUsername(username) {
    if (username) {
      cy.get('input[name="username"]').type(username);
    }
  }

  fillPassword(password) {
    if (password) {
      cy.get('input[name="password"]').type(password);
    }
  }

  clickLogin() {
    cy.get('button[type="submit"]').click();
  }

  getErrorMessage() {
    return cy.get('.oxd-alert-content-text').should('be.visible').and('contain', 'Invalid credentials');
  }

  getRequiredMessage() {
    return cy.get('.oxd-input-field-error-message').should('contain.text', 'Required');
  }
  
  clickForgotPassword() {
    cy.contains('Forgot your password?').click();
  }

  typeResetUsername(username) {
    cy.get("input[placeholder='Username']").type(username);
  }

  typeResetUsername(username) {
    cy.get("input[placeholder='Username']").type(username);
  }

  clickResetSubmit() {
    cy.get("button[type='submit']").click();
  }

  clickCancelReset() {
    cy.get('button[type="button"]').contains('Cancel').click();
  }

}


export default new LoginPages();