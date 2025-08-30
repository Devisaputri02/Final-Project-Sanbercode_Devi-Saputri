import loginPages from '../../pages/LoginPages';
import loginData from '../../fixtures/DataLogin.json';

describe('Login Feature - OrangeHRM', () => {
  beforeEach(() => {
    cy.intercept('GET', '/web/index.php/core/i18n/messages').as('getMessages');
    loginPages.visit();
  });

  it('TC_Login_01 - Login with valid credentials', () => {
    loginPages.fillUsername(loginData.validUser.username);
    loginPages.fillPassword(loginData.validUser.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/dashboard');
  });

   it('TC_Login_02 - Invalid username', () => {
    loginPages.fillUsername(loginData.invalidUsername.username);
    loginPages.fillPassword(loginData.invalidUsername.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    loginPages.getErrorMessage();
  });

  it('TC_Login_03 - Invalid password', () => {
    loginPages.fillUsername(loginData.invalidPassword.username);
    loginPages.fillPassword(loginData.invalidPassword.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    loginPages.getErrorMessage();
  });


  it('TC_Login_04 - Invalid username & password', () => {
    loginPages.fillUsername(loginData.invalidUsernamePassword.username);
    loginPages.fillPassword(loginData.invalidUsernamePassword.password);
    loginPages.clickLogin();

    cy.wait('@getMessages').its('response.statusCode').should('eq', 200);
    loginPages.getErrorMessage();
  });

  it('TC_Login_05 - Empty credentials', () => {
    loginPages.fillUsername(loginData.invalidEmpty.username);
    loginPages.fillPassword(loginData.invalidEmpty.password);
    loginPages.clickLogin();

    loginPages.getRequiredMessage().should('contain', 'Required');
  });

    it('TC_Login_06 - Empty username only', () => {
    loginPages.fillUsername(loginData.EmptyUsername.username);
    loginPages.fillPassword(loginData.EmptyUsername.password);
    loginPages.clickLogin();

    loginPages.getRequiredMessage().should('contain', 'Required');
  });

  it('TC_Login_07 - Empty password only', () => {
    loginPages.fillUsername(loginData.EmptyPasword.username);
    loginPages.fillPassword(loginData.EmptyPasword.password);
    loginPages.clickLogin();

    loginPages.getRequiredMessage().should('contain', 'Required');
  });
  

});