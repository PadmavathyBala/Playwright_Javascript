import { test, expect } from "@playwright/test";
import * as xlsx from 'xlsx';
import path from "node:path";

const filepath = path.join(__dirname, "../testData/login_details.xlsx");
//const filepath = "testData/data.json"

const xlwkbk = xlsx.readFile(filepath);
const sheetname0 = xlwkbk.SheetNames[0];
const sheetdata = xlwkbk.Sheets[sheetname0];
const records = xlsx.utils.sheet_to_json(sheetdata, { defval: '' });

test.describe("DataParameterisation_using excel", () => {
  for (const { Email, Password, Status } of records) {
    test(`LoginTest_array with username:${Email}`, async ({ page }) => {
      await page.goto('https://demowebshop.tricentis.com/');
      await page.locator('a.ico-login').click();
      await page.locator('input#Email').fill(Email);
      await page.locator('input#Password').fill(Password);
      await page.getByRole("button", { name: "Log in" }).click();
      if (Status.toLowerCase() === 'valid') {
        await expect(page.locator('a.ico-logout')).toBeVisible();
      } else {
        await expect(page.locator('div.validation-summary-errors>span'))
          .toHaveText('Login was unsuccessful. Please correct the errors and try again.');
      }
    });
  }
});