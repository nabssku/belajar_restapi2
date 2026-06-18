const puppeteer = require('puppeteer');
const serial = require("generate-serial-key");
const { del } = require('request');
const { delay } = require('lodash');

var email = 'apiku26'
var pass = 'apiku242006'
var otp = serial.generate(5, "_", 5)

const kirimotp = async (ig) =>  {
    const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();
  page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 1 });
  await page.goto("https://www.instagram.com/accounts/login/");
  await page.waitForSelector('input[name="username"]');
  await page.type('input[name="username"]', email);
  await page.type('input[name="password"]', pass);
  await page.click('button[type="submit"]', {delay: 2000});
  await page.waitForSelector("div._ac8f button");
  await page.click("div._ac8f button");
  await page.waitForSelector("div._a9-z button._a9_1");
  await page.click("div._a9-z button._a9_1");
  page.goto("https://www.instagram.com/" + ig + "/", { delay: 4500 });
  try {
    await page.waitForSelector('div.x1i10hfl[role="button"]', { timeout: 3000 })
    console.log("Tidak DiPrivate");
    await page.click('div.x1i10hfl[role="button"]');
    await page.waitForSelector("textarea");
    await page.type(
      "textarea",
      "Kode OTP Mu Adalah => " +
        otp +
        " Mohon Jangan Disebar Kesiapapun, Regards Nabils24"
    );
    await page.keyboard.press("Enter", { delay: 1000 });
    var result = {
        code: 200,
        message: "success",
        creator : "Nabils24",
        data: {
            ig: ig,
            otp: otp
        }
    }
    return result
  } catch (error) {
    var result = {
        code: 404,
        message: "Akun Private",
        creator : "Nabils24",
        data: {
            ig: ig,
            otp: '*****'
        }
    }
    return result
  }
     
};

module.exports = {
    kirimotp
}