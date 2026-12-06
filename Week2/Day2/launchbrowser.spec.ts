import {test,chromium,webkit} from "@playwright/test"
test('Launch browser',async() =>{

 let browser = await chromium.launch({channel:"msedge",headless:false})
let context = await browser.newContext()
let page = await context.newPage() 
await page.goto('https://www.flipkart.in/');
const flip = await page.title()
let url = page.url()
console.log(flip)
console.log(url)

 let browser1 = await webkit.launch({headless:false})
let context1 = await browser1.newContext()
let page1 = await context1.newPage() 
await page1.goto("https://www.redbus.in/");
const red = await page1.title()
let url1 = page1.url()
console.log(red)
console.log(url1)

})




