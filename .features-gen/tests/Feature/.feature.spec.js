// Generated from: tests\Feature\.feature
import { test } from "playwright-bdd";

test.describe('OrangeHRM Login', () => {

  test('Login using extracted credentials', async ({ Given, When, Then, And, page }) => { 
    await Given('user is on login page', null, { page }); 
    await When('user extracts credentials from page'); 
    await And('user logs in with extracted credentials'); 
    await Then('user should be logged in successfully'); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\Feature\\.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given user is on login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When user extracts credentials from page","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And user logs in with extracted credentials","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then user should be logged in successfully","stepMatchArguments":[]}]},
]; // bdd-data-end