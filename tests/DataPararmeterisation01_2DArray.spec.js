import {test,expect} from "@playwright/test"

const Logindetails = [
    ['laura.taylor1234@example.com','test123','valid'],
    ['invaliduser@example.com','test321','invalid'],
    ['validuser@example.com','testxyz','invalid'],
    ['','','invalid']
]

test.describe("DataParameterisation_using 2D arrays",async ()=>{
for (const [username, password,validity] of Logindetails)
    { 
        test(`LoginTest_array with username:${username}`,async ({page})=>{
            await page.goto('https://demowebshop.tricentis.com/')
            await page.locator('a.ico-login').click()
            await page.locator('input#Email').fill(username)
            await page.locator('input#Password').fill(password)
            await page.locator("//input[@value='Log in']").click()
            if (validity.toLowerCase() === 'valid')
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