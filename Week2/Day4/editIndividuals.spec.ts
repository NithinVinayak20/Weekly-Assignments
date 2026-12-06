import {expect, test} from '@playwright/test'
test('Create Lead', async({page})=>{
await page.goto("https://login.salesforce.com/") // https://orgfarm-fda615879f-dev-ed.develop.my.salesforce.com/
await page.getByRole('textbox',{name:'Email'}).fill("nithinvnk@gmail.com") //nithinvnk.a44df3add3c5@agentforce.com

await page.getByRole('button',{name:'Continue'}).click()
await page.getByLabel("Password for nithinvnk@gmail.com").fill("Shyamkarthik@24")
await page.getByRole('button',{name:'Log In'}).click()
await page.getByRole('button',{name: 'App Launcher'}).click()
await page.getByRole('button',{name: 'View All Applications'}).click()
await page.locator("//a[@data-label='Individuals']").click()
await page.getByPlaceholder("Search this list...").fill("karthik")
await page.keyboard.press('Enter')
await page.locator("//span[@data-cell-type='lstListViewRowLevelAction']").click()
await page.locator("//a[@title='Edit']").last().click()
await page.getByRole('combobox',{name: 'Salutation --None--'}).click()
await page.getByRole('option',{name: 'Mr.'}).click()
await page.getByPlaceholder("First Name").fill("Shyam")
await page.locator("//button[@title='Save']").click()
await expect(page.locator("//a[@title='Shyam Karthik']")).toBeVisible()

}
)