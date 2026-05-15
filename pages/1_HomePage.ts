import { Page, test, Locator } from '@playwright/test';

export class Homepage {

    //locators
    private readonly page: Page;         //this will req for action method
    private readonly lnkMyAccount: Locator;
    private readonly lnkRegister: Locator;
    private readonly lnkLogin: Locator;
    private readonly txtSearchBox: Locator;
    private readonly btnSearch: Locator;

    //constructor
    constructor(page: Page)//this constructor will receive as page parametre we will assign local=global
    {
        this.page = page;
        this.lnkMyAccount = page.locator("//i[@class='fa fa-user']");
        this.lnkRegister = page.locator("#top-links > ul > li.dropdown.open > ul > li:nth-child(1) > a");
        this.lnkLogin = page.locator("#top-links > ul > li.dropdown.open > ul > li:nth-child(2) > a");
        this.txtSearchBox = page.locator("#search > input");
        this.btnSearch = page.locator("#search > span > button");

    }


    //action methods
    async isHomePageExists()// Check if HomePage exists or not
    {
        let title: string = await this.page.title();
        if (title) {
            return true;
        }
        return false;
    }

    // Click "My Account" link
    async clickMyAccount() {
        try {
            await this.lnkMyAccount.click();
        }
        catch (error) {
            console.log(`Exception occurred while clicking, 'My Account': ${error} `);
            throw error;
        }
    }

    //click Register

    async clickRegister()
    {
        try {
            this.lnkRegister.click();
        }
        catch(error)
        {
            console.log(`Exception occurred while clicking 'registerlnk': ${error} `);
            throw error;
        }
    }
    // Click "Login" link
    async clickLogin() {
        try {
            this.lnkLogin.click;
        }
        catch (error) {
            console.log(`Exception occurred while clicking 'Login': ${error} `);
            throw error;

        }


    }


    async enterProductName(pname: string) {
        try {
            await this.txtSearchBox.fill(pname);
        }
        catch (error) {
            console.log(`Exception occured while sending value into 'searchbox':${error}`);
            throw error;
        }
    }
    async clickSearchButton() {
        try {
            await this.btnSearch.click();
        }
        catch (error) {
            console.log(`Exception occured while clicking on 'search Button':${error}`);
            throw error;
        }

    }
}