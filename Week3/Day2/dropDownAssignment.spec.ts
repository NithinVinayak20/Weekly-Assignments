import {test,expect} from '@playwright/test'
import { log } from 'node:console'
{
    test("Handling Dropdown", async({page})=>
    {
        await page.goto("https://www.telerik.com/contact")
        await page.locator("//select[@id='Dropdown-1']").selectOption('General Inquiries')
        console.log("General inquiries")
        await page.locator("//select[@id='Dropdown-2']").selectOption({label: 'DevCraft'})
        console.log("DevCraft")
        await page.locator("//select[@id='Country-1']").selectOption({index: 3})
        console.log("Afg")

    })
}