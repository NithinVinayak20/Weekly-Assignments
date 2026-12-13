import {expect, test} from '@playwright/test'
test('Create Lead', async({page})=>{
await page.goto("https://leaftaps.com/opentaps/control/main")
await page.locator("//input[@id='username']").fill("Demosalesmanager")
await page.locator("//input[@id='password']").fill("crmsfa")
await page.locator("//input[@value='Login']").click()
await page.waitForTimeout(5000)
await page.context().storageState({path:'playwright/.auth/user.json'})
}
)