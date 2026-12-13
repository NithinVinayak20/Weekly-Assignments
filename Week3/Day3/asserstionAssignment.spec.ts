import {test,expect} from '@playwright/test'
test("Assertions",async({page})=>{
await page.goto("https://leafground.com/input.xhtml")
//input[@id='j_idt88:j_idt93']
await expect(page.locator("input[placeholder='Disabled']")).toBeDisabled()
console.log("It is disabled")
await expect(page.getByRole('textbox',{name: 'Username'})).toBeEditable()
console.log("It is editable")
await page.getByRole('textbox',{name: 'Username'}).fill("Nithin")
await expect.soft(page.locator("input[placeholder='Your email and tab']")).toBeDisabled()
//await page.waitForTimeout(5000)
await page.locator("[placeholder='About yourself']").fill("Playwright testing")
})
