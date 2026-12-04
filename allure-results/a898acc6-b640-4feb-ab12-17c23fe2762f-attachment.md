# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Addtocarttest.spec.js >> add to cart
- Location: tests\Addtocarttest.spec.js:6:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Product added"
Received: "Product added."
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | export class Productselection{
  3  |  constructor(page){
  4  |  this.page=page
  5  |  this.product=page.locator('//a[text()="Samsung galaxy s6"]')
  6  |  this.addtocartclick=page.locator('//a[text()="Add to cart"]') 
  7  | 
  8  |  }
  9  |  async navigatetoapplication() { 
  10 |       await this.page.goto('https://www.demoblaze.com/')   
  11 |     }
  12 |  async productclickaction(){
  13 |    await this.product.click()
  14 |  }
  15 |  async producttocartaction(){
  16 |    await this.addtocartclick.click()
  17 |  }
  18 |  async assertionproductaddedtocart(){
  19 |      await this.page.on('dialog',async popuptext=>{
> 20 |     expect(popuptext.message()).toBe('Product added')
     |                                 ^ Error: expect(received).toBe(expected) // Object.is equality
  21 |     await popuptext.accept()
  22 |      })
  23 |     }
  24 |  
  25 | }
  26 | 
```