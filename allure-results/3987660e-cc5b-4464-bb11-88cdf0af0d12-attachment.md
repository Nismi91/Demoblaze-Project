# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpurchase.spec.js >> Purchasing a product under phones
- Location: tests\Productpurchase.spec.js:7:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Product added"
Received: "Product added."
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | export class Productpurchase{
  3  |  constructor(page){
  4  |  this.page=page
  5  |  this.product=page.locator('//a[text()="Nokia lumia 1520"]')
  6  |  this.addtocartclick=page.locator('//a[text()="Add to cart"]') 
  7  |  this.cartbutton=page.locator('//a[text()="Cart"]')
  8  |  this.placeorderbutton=page.locator('//button[text()="Place Order"]')
  9  |  this.name=page.locator('#name')
  10 |  this.country=page.locator('#country')
  11 |  this.city=page.locator('#city')
  12 |  this.creditcard=page.locator('//label[text()="Credit card:"]')
  13 |  this.month=page.locator('#month')
  14 |  this.year=page.locator('#year')
  15 | this.purchasebutton=page.locator('//button[text()="Purchase"]')
  16 | }
  17 | async navigatetoapplication() { 
  18 |       await this.page.goto('https://www.demoblaze.com/')   
  19 |     }
  20 | async productselection(){
  21 |    await this.product.click()
  22 |  }
  23 |  async addingtocart(){
  24 |     await this.addtocartclick.click()
  25 |  }
  26 |  async assertionproductaddedtocart(){
  27 |      await this.page.on('dialog',async popuptext=>{
> 28 |     expect(popuptext.message()).toBe('Product added')
     |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  29 |     await popuptext.accept()
  30 |      })
  31 |     }
  32 |      async cartaction(){
  33 |     await this.cartbutton.click()
  34 |  }
  35 | async orderplacing(){
  36 |  await this.placeorderbutton.click()
  37 | 
  38 | }
  39 | async orderplacingdetails(){
  40 |     await this.name.fill('Nimmi')
  41 |     await this.country.fill('Mexico')
  42 |     await this.city.fill('Guadalajara')
  43 |     await this.creditcard.fill('234567803457')
  44 |     await this.month.fill('November')
  45 |     await this.year.fill('2026')
  46 | }
  47 | 
  48 | async purchaseaction(){
  49 |   await this.purchasebutton.click()
  50 | }
  51 | async successfullproductpurchase(){
  52 |  await expect(this.getByText('Thank you for your purchase!')).toBeVisible()
  53 | }
  54 | }
```