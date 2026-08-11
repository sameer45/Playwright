Feature: API testing

#Background:
   # Given Excel workbook "data" and sheetname is "Update_User"
    
    


@api
Scenario: Generate_Valid_Token_TC07
    Given Excel workbook "data" and sheetname is "Token"
    And Read json template from file "token.json"
    # Given I have the API endpoint "https://restful-booker.herokuapp.com/auth"
    # When I send a POST request to the endpoint
    # Then the response status code should be 201
    # And the response body should contain the expected data


@api
Scenario: Update_user_with_all_fields_TC08  
    Given Excel workbook "data" and sheetname is "Update_User"  
    And Read json template from file "update_user.json"
    # Given I have the API endpoint "https://restful-booker.herokuapp.com/booking/1"
    # When I send a PUT request to the endpoint
    # Then the response status code should be 200
  