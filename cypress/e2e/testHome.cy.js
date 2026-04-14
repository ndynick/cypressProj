// describe('template spec', () => {
//   it('passes', () => {
//     cy.visit('https://www.selenium.dev/selenium/web/web-form.html')
//     cy.get("h1").contains("Web form")
//     cy.get("#my-radio-2").check()
//   })


// })

describe('template spec2', () =>{
  it('passes',() => {
    cy.visit('https://www.selenium.dev/selenium/web/web-form.html')
    cy.get('h1').contains('Web form')
    // cy.get('input[name="my-readonly"]').should('contain','Readonly input')
  })

})