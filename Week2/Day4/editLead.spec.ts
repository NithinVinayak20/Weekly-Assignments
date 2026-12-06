import {expect, test} from '@playwright/test'
test('Create Lead', async({page})=>{
await page.goto("https://leaftaps.com/opentaps/control/main")
await page.locator("//input[@id='username']").fill("democsr2")
await page.locator("//input[@id='password']").fill("crmsfa")
await page.locator("//input[@value='Login']").click()
await page.getByRole('link',{name: 'CRM/SFA'}).click()
await page.getByRole('link',{name: 'Leads'}).click()
await page.getByRole('link',{name: 'Create Lead'}).click()
await page.locator("//input[@id='createLeadForm_companyName']").fill("TCS")
await page.locator("//input[@id='createLeadForm_firstName']").fill("Shyamss")
await page.locator("//input[@id='createLeadForm_lastName']").fill("Karthikss")
await page.locator("//input[@name='submitButton']").click()
await page.getByRole('link',{name: 'Edit'}).click()
//await page.locator("//input[@id='createLeadForm_companyName']").clear()
await page.locator("//input[@id='updateLeadForm_companyName']").fill("Deloite")
await page.getByRole('button',{name: 'Update'}).click()
}
)