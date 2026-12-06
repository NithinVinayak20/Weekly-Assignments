import{test} from '@playwright/test'
import { link } from 'node:fs'
test("Playwright Locators",async ({page})=>
{
await page.goto("https://parabank.parasoft.com/parabank/index.html")
await page.getByRole('link',{name: 'Forgot login info?'}).click()
await page.getByAltText('ParaBank').click()
await page.getByText('Locations').first().click()
await page.locator("//button[@type='submit']").click()
//page.waitForTimeout(8000)
await page.locator("//input[@name='search']").fill('Chennai')




})