import loginPage from '../../pages/LoginPages';
import directoryPage from '../../pages/DirectoryPages';
import loginData from '../../fixtures/DataLogin.json';
import directoryData from '../../fixtures/DirectoryData.json';

describe('Directory Dashboard Feature - OrangeHRM', () => {

  beforeEach(() => {
    // Login
    loginPage.visit();
    loginPage.fillUsername(loginData.validUser.username);
    loginPage.fillPassword(loginData.validUser.password);
    loginPage.clickLogin();

    // Intercept API Directory sebelum masuk dashboard
    cy.intercept('GET', '/web/index.php/api/v2/directory/employees*').as('directoryRequest');

    cy.url().should('include', '/dashboard');

    // Pilih menu Directory
    directoryPage.clickMenuDirectory();

    // Menunggu API Directory
    cy.wait('@directoryRequest').its('response.statusCode').should('eq', 200);
    cy.url().should('include', '/viewDirectory');
  });

  it('TC_DIR_01 - Search employee by name', () => {
    directoryPage.typeEmployeeName(directoryData.Employee.EmployeeName);
    directoryPage.clickSearch();
    cy.get('.orangehrm-container').should('contain.text', directoryData.Employee.EmployeeName) 
  });

  it('TC_DIR_02 - Filter employee by Job Title', () => {
    directoryPage.selectJobTitle();
    directoryPage.clickSearch();
    cy.get('.orangehrm-container').should('exist').and('contain.text', 'QA Engineer');

  });

  it('TC_DIR_03 - Filter employee by Location', () => {
    directoryPage.selectLocation();
    directoryPage.clickSearch();
    cy.get('.orangehrm-container').should('exist').and('contain.text', 'Texas R&D');


  });

  it('TC_DIR_04 - Reset Directory Dashboard', () => {
    directoryPage.typeEmployeeName(directoryData.Employee.EmployeeName);
    directoryPage.selectJobTitle();
    directoryPage.selectLocation();
    directoryPage.clickSearch();

    directoryPage.clickReset();

  });
});
