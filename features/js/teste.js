const { Given, When, Then, BeforeAll, AfterAll, setDefaultTimeout } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const { expect } = require('expect');

setDefaultTimeout(60 * 1000);

let browser;
let context;
let page;

BeforeAll(async () => {
    browser = await chromium.launch();
    context = await browser.newContext();
    page = await context.newPage();
})

Given('I am on conduit app Sign In page', async () => {
    await page.goto('https://demo.realworld.show/login')
    const title = await page.title()
    expect(title).toBe('Conduit')
})

When('I enter email and password', async () => {
    await page.fill('input[type = "email"]', 'diogosantana917@gmail.com')
	await page.press('input[type = "email"]', 'Tab')
	await page.fill('input[type = "password"]', 'test123')
});

When('I click on Sign In button', async () => {
    await page.click("form >> 'Sign in'")
});

Then('The page should display "Your Feed"', async () => {
    const texto = await page.locator('.feed-toggle')
    expect(await texto.textContent()).toContain('Your Feed')
});

AfterAll( async () => {
    await browser.close();
}); 
