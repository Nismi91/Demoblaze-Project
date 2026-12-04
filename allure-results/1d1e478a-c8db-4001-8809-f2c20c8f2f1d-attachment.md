# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: logintest.spec.js >> signup with invalid username and valid password
- Location: tests\logintest.spec.js:17:7

# Error details

```
Error: locator.fill: Target page, context or browser has been closed
Call log:
  - waiting for locator('#loginusername')
    - locator resolved to <input type="text" id="loginusername" class="form-control"/>
    - fill("Bhavya")
  - attempting fill action
    2 × waiting for element to be visible, enabled and editable
      - element is not visible
    - retrying fill action
    - waiting 20ms
    2 × waiting for element to be visible, enabled and editable
      - element is not visible
    - retrying fill action
      - waiting 100ms
    16 × waiting for element to be visible, enabled and editable
       - element is not visible
     - retrying fill action
       - waiting 500ms
    - waiting for element to be visible, enabled and editable

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test' 
  2  | 
  3  |  test('login with valid credentials',async({page})=>{
  4  |  await page.goto('https://www.demoblaze.com/')
  5  |  
  6  |  const login=page.locator('#login2')
  7  |  await login.click()
  8  |  const username=page.locator('#loginusername')
  9  |  await username.fill("Nimmi")
  10 |  const password=page.locator('#loginpassword')
  11 |  await password.fill("Nimmi@2026")
  12 |   const loginbutton=page.locator('//button[text()="Log in"]')
  13 |  await loginbutton.click()
  14 |   await expect(page).toHaveURL('https://www.demoblaze.com/')
  15 |  })
  16 | 
  17 |  test.only('signup with invalid username and valid password',async({page})=>{
  18 |  await page.goto('https://www.demoblaze.com/')
  19 |  const signupbuttontab=page.locator('#signin2')
  20 |  await signupbuttontab.click()
  21 |  const username=page.locator('#loginusername')
> 22 |  await username.fill("Bhavya")
     |                 ^ Error: locator.fill: Target page, context or browser has been closed
  23 |  const password=page.locator('#loginpassword')
  24 |  await password.fill("Nimmi@2026")
  25 |   const loginbutton=page.locator('//button[text()="Log in"]')
  26 |  await loginbutton.click()
  27 |   await expect(page).toHaveURL('https://www.demoblaze.com/')
  28 |  })
  29 | 
```