import { Given, When, Then } from '@cucumber/cucumber';

import { expect,request } from '@playwright/test';
import { getExcelDataByTC, loadExcel } from '../utilities/excelReader';

const fs = require('fs');

import { executeQuery } from "../utilities/db";





let token: string;

let url: string;

let response : any;

let apiContext : any;

let data:any;

let sheetName :string;
let workBook :string;

const template: any = {};


Given('Excel workbook {string} and sheetname is {string}', async function (workbook,sheetname) { 
this.sheetName = sheetname;
this.workBook = workbook;
  console.log("Workbook Name is : " + this.workBook);
  console.log("Sheet Name is : " + this.sheetName);
  loadExcel("src/testdata/"+this.workBook+".xlsx", this.sheetName);

   try{
      this.data = await getExcelDataByTC(this.TCName);
      }catch(e)
      {
           console.error(e);
      }
      
      

});

Given('Read json template from file {string}', async function (filename) { 
 this.template = JSON.parse(
    fs.readFileSync("src/APIs_Templates/"+filename, 'utf-8')
);

console.log("Template read from file is : " + JSON.stringify(this.template));

});



Given('I have the API endpoint {string}', async function (endpoint) { 

    url = endpoint;

    apiContext = await request.newContext();
  
   const users = await executeQuery(
        "SELECT * FROM leaddetails"
        
    );

    console.log(users);

    



});

When('I send a POST request to the endpoint', async function () { 
  
  response = (await apiContext.post(url, {
   headers: {
     "Content-Type": "application/json"
   
   },
   data: {    
     "username" : "admin",
    "password" : "password123"
}
 }));

   
   console.log(await response.json());
    const responsebody = await response.json();
    token = responsebody.token;
    console.log("Token is : " + token);

});

Then('the response status code should be 201', async function () { 
  
    expect(response.status()).toBe(201);

});

Then('the response body should contain the expected data', async function (endpoint) { 
  
  expect(await response.json()).toHaveProperty('token');
});


When('I send a PUT request to the endpoint', async function () { 
  
  response = (await apiContext.put(url, {
   headers: {
     "Content-Type": "application/json",
     "Accept": "application/json",
     "Cookie": "token=" + token
   
   },
   data: {    
    "firstname" : "James",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"
}
 }));

   
   console.log(await response.json());
   

});

Then('the response status code should be 200', async function () { 
  
    expect(response.status()).toBe(200);

});