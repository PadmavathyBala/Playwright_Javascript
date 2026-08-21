import {test,expect} from "@playwright/test"
import { readFileSync } from "fs"
import {parse} from "csv-parse/sync"

const filepath = "testData/login_details.csv"
const fileContent = readFileSync(filepath,'utf-8')
const records = parse(fileContent,{columns : true, skip_empty_lines : true})


test.describe("DataParameterisation_using csv",async ()=>{
for (const data of records)
    { 
        test(`LoginTest_array with username:${data.email}`,async ({page})=>{
            await page.goto('https://demowebshop.tricentis.com/')
            await page.locator('a.ico-login').click()
            await page.locator('input#Email').fill(data.email)
            await page.locator('input#Password').fill(data.password)
            await page.locator("//input[@value='Log in']").click()
            if (data.status.toLowerCase() === 'valid')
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