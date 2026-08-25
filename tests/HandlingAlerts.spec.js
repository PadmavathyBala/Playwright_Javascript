import {test, expect} from  '@playwright/test'
//Register a dialog handler prior to the event that triggers the dialog
test('Dialog_alert @CICD tests', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog=>{
        await expect(dialog.type()).toContain('alert')
        await expect(dialog.message()).toContain('I am an alert box!')
        await dialog.accept()
    })
    await page.locator('#alertBtn').click()
})

test('Dialog_ConfirmationBox @CICD test', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog=>{
        await expect(dialog.type()).toContain('confirm')
        await expect(dialog.message()).toContain('Press a button!')
        await dialog.accept()
    })
    //Verify 'OK' button click 
    page.locator('#confirmBtn').click()
    await expect(page.locator('#demo')).toHaveText('You pressed OK!')
  
})


test('Dialog_Prompt @CICD test', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    page.on('dialog', async dialog=>{
        expect(dialog.type()).toContain('prompt')
        await dialog.accept("SampleText")
    })
    //Verify entered text message button click 
    await page.locator('#promptBtn').click()
    let txt = "SampleText"
    await expect(page.locator('#demo')).toHaveText(`Hello ${txt}! How are you today?`)
    })
  
