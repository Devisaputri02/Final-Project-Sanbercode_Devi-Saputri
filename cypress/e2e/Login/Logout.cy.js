import logoutPages from '../../Pages/LogoutPages';
import loginData from '../../fixtures/DataLogin.json';

describe('Logout Feature - OrangeHRM', () => {
  it('TC_Logout_01 - Logout Verification', () => {
    // Intercept saat login
    cy.intercept('GET', '/web/index.php/api/v2/dashboard/employees/action-summary').as('loginRequest');

    // Intercept saat redirect logout
    cy.intercept('GET', '/web/index.php/auth/login').as('logoutRedirect');

    // Step login
    logoutPages.visit();
    logoutPages.fillUsername(loginData.validUser.username);
    logoutPages.fillPassword(loginData.validUser.password);
    logoutPages.clickLogin();

    // Validasi login berhasil
    cy.wait('@loginRequest');
    cy.url().should('include', '/dashboard');

    // Step logout
    logoutPages.clickUserDropdown();
    logoutPages.clickLogout();

    // Validasi logout berhasil
    cy.wait('@logoutRedirect');
    cy.url().should('include', '/auth/login');
  });
});