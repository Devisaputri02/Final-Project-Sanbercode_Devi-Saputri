import loginPages from '../../pages/LoginPages';
import loginData from '../../fixtures/DataLogin.json';

describe('Forgot Password Feature - OrangeHRM', () => {
  beforeEach(() => {
    cy.intercept('GET', '/web/index.php/core/i18n/messages').as('getMessages');
    loginPages.visit();
  });

  it('TC_ForPass_001: Forgot password with valid username', () => {
    loginPages.clickForgotPassword();
    cy.url().should('include', '/requestPasswordResetCode');

    loginPages.typeResetUsername(loginData.validUser.username);
    loginPages.clickResetSubmit();

    cy.get('.orangehrm-card-container').should('contain.text', 'Reset Password link sent successfully');
  });

  it('TC_ForPass_002: Click Cancel on reset password page', () => {
    loginPages.clickForgotPassword();
    cy.url().should('include', '/requestPasswordResetCode');

    loginPages.clickCancelReset();
    cy.url().should('include', '/auth/login');
  });


});