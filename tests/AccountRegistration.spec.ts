/*
* Test Case: Account Registration

Tags: @master @sanity @regression

* Steps:
* 1) Navigate to application URL
* 2) Go to 'My Account' and click 'Register'
* 3) Fill in registration details with random data
*. 4) Agree to Privacy Policy and submit the form
*.5) Validate the confirmation message
*/


import { test, expect } from '@playwright/test';
import { Homepage } from '../pages/1_HomePage';
import { RegistrationPage } from '../pages/2_RegistrationPage';
import { RandomDataUtil } from '../utils/randomDataGenerator';
import { TestConfig } from '../test.config';

let home: Homepage;
let registrationPage: RegistrationPage;
let config: TestConfig;

test.beforeEach(async ({ page }) => {
    const config = new TestConfig();
    await page.goto(config.appUrl);// 1) Navigate to application URL

    home = new Homepage(page);//2) Go to 'My Account' and click 'Register'
    registrationPage = new RegistrationPage(page);//3) Fill in registration details 
    //    with random data

})


test.afterEach(async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.close();
})

test('User Registration Test', async () => {



    home.isHomePageExists();
    home.clickMyAccount();
    home.clickRegister();

    await registrationPage.setFirstName(RandomDataUtil.getFirstName());
    await registrationPage.setLastName(RandomDataUtil.getlastName());
    await registrationPage.setEmail(RandomDataUtil.getEmail());
    await registrationPage.setTelephone(RandomDataUtil.getPhoneNumber());

    const password = RandomDataUtil.getPassword();//as this method will generate new password 
    // evertime it called thats why we are storing ionto one variable to keep same password
    await registrationPage.setPassword(password);
    await registrationPage.setConfirmPassword(password);

    await registrationPage.setPrivacyPolicy();
    await registrationPage.clickContinue();

    //Validate the confirmation message

    const confirmationMsg = await registrationPage.getConfirmationMsg();
    expect(confirmationMsg).toContain('Your Account Has Been Created!')



})