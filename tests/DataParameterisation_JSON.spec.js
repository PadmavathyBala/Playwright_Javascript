import {test,expect} from "@playwright/test"
import { readFileSync } from "fs"
const filepath = "testData/data.json"
const fileContent = readFileSync(filepath,'utf-8')
const JSONdata = JSON.parse(fileContent)

test.describe("DataParameterisation_using JSON",async ()=>{
for (const {email, password,status} of JSONdata)
    { 
        test(`LoginTest_array with username:${email}`,async ({page})=>{
            await page.goto('https://demowebshop.tricentis.com/')
            await page.locator('a.ico-login').click()
            await page.locator('input#Email').fill(email)
            await page.locator('input#Password').fill(password)
            await page.locator("//input[@value='Log in']").click()
            if (status.toLowerCase() === 'valid')
            {
                const Logoutlink = page.locator('a.ico-logout')
                await expect(Logoutlink).toBeVisible()
            } else {
                const ErrorMsg_Unsuccessful_login = page.locator('div.validation-summary-errors>span')
                await expect(ErrorMsg_Unsuccessful_login).toHaveText('Login was unsuccessful. Please correct the errors and try again.')
            }


        })
        

    }
})