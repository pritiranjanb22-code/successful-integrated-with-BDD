Feature: OrangeHRM Login

  Scenario: Login using extracted credentials
    Given user is on login page
    When user extracts credentials from page
    And user logs in with extracted credentials
    Then user should be logged in successfully
