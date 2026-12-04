# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpurchase.spec.js >> Purchasing a product under monitors
- Location: tests\Productpurchase.spec.js:25:1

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
  14 |  this.year=page.locator('//label[text()="Year:"]')
  15 |  this.purchasebutton=page.locator('//button[text()="Purchase"]')
  16 | // monitor
  17 |  this.monitorscategory=page.locator('//a[text()="Monitors"]')
  18 |  this.applemonitor=page.locator('//a[text()="Apple monitor 24"]')
  19 | 
  20 | }
  21 | async navigatetoapplication() { 
  22 |       await this.page.goto('https://www.demoblaze.com/')   
  23 |     }
  24 | async productselection(){
  25 |    await this.product.click()
  26 |  }
  27 |  async monitorscategoryselection(){
  28 |     await this.monitorscategory.click()
  29 |  }
  30 |  async Monitorcarted(){
  31 |     await this.applemonitor.click()
  32 |  }
  33 |  async addingtocart(){
  34 |     await this.addtocartclick.click()
  35 |  }
  36 |  async assertionproductaddedtocart(){
  37 |      await this.page.on('dialog',async popuptext=>{
> 38 |     expect(popuptext.message()).toBe('Product added')
     |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  39 |     await popuptext.accept()
  40 |      })
  41 |     }
  42 |      async cartaction(){
  43 |     await this.cartbutton.click()
  44 |  }
  45 | async orderplacing(){
  46 |  await this.placeorderbutton.click()
  47 | 
  48 | }
  49 | async orderplacingdetails(){
  50 |     await this.name.fill('Nimmi')
  51 |     await this.country.fill('Mexico')
  52 |     await this.city.fill('Guadalajara')
  53 |     await this.creditcard.fill('234567803457')
  54 |     await this.month.fill('November')
  55 |     await this.year.fill('2026')
  56 | }
  57 | 
  58 | async purchaseaction(){
  59 |   await this.purchasebutton.click()
  60 | }
  61 | async successfullproductpurchase(){
  62 |  await expect(this.page.getByText('Thank you for your purchase!')).toBeVisible()
  63 | }
  64 | }
```