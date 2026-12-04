# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Productpurchase.spec.js >> Purchasing a product under monitors
- Location: tests\Productpurchase.spec.js:32:1

# Error details

```
Error: locator.fill: value: expected string, got number
```

# Page snapshot

```yaml
- generic [ref=f3e1]:
  - dialog "Place order" [ref=f3e2]:
    - document [ref=f3e3]:
      - generic [ref=f3e4]:
        - generic [ref=f3e5]:
          - heading "Place order" [level=5] [ref=f3e6]
          - button "Close" [ref=f3e7] [cursor=pointer]: ×
        - generic [ref=f3e9]:
          - generic [ref=f3e10]: "Total: 400"
          - generic [ref=f3e11]:
            - generic [ref=f3e12]: "Name:"
            - 'textbox "Total: 400 Name:" [ref=f3e13]': Nimmi
          - generic [ref=f3e14]:
            - generic [ref=f3e15]: "Country:"
            - textbox "Country:" [ref=f3e16]: Mexico
          - generic [ref=f3e17]:
            - generic [ref=f3e18]: "City:"
            - textbox "City:" [ref=f3e19]: Guadalajara
          - generic [ref=f3e20]:
            - generic [ref=f3e21]: "Credit card:"
            - textbox "Credit card:" [ref=f3e22]: "234567899"
          - generic [ref=f3e23]:
            - generic [ref=f3e24]: "Month:"
            - textbox "Month:" [active] [ref=f3e25]: November
          - generic [ref=f3e26]:
            - generic [ref=f3e27]: "Year:"
            - textbox "Year:" [ref=f3e28]
        - generic [ref=f3e30]:
          - button "Close" [ref=f3e31]
          - button "Purchase" [ref=f3e32]
  - text:             
  - navigation [ref=f3e33]:
    - generic [ref=f3e34]:
      - link "PRODUCT STORE" [ref=f3e35] [cursor=pointer]:
        - /url: index.html
      - list [ref=f3e38]:
        - listitem [ref=f3e39]:
          - link "Home (current)" [ref=f3e40] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=f3e41]: (current)
        - listitem [ref=f3e42]:
          - link "Contact" [ref=f3e43] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e44]:
          - link "About us" [ref=f3e45] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e46]:
          - link "Cart" [ref=f3e47] [cursor=pointer]:
            - /url: "#"
        - listitem
        - listitem [ref=f3e48]:
          - link "Log out" [ref=f3e49] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f3e50]:
          - link "Welcome Nimmi" [ref=f3e51] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=f3e53]:
    - generic [ref=f3e54]:
      - heading "Products" [level=2] [ref=f3e55]
      - table [ref=f3e57]:
        - rowgroup [ref=f3e58]:
          - row [ref=f3e59]:
            - columnheader "Pic" [ref=f3e60]
            - columnheader "Title" [ref=f3e61]
            - columnheader "Price" [ref=f3e62]
            - columnheader "x" [ref=f3e63]
        - rowgroup [ref=f3e64]:
          - row [ref=f3e65]:
            - cell [ref=f3e66]
            - cell "Apple monitor 24" [ref=f3e68]
            - cell "400" [ref=f3e69]
            - cell [ref=f3e70]:
              - link "Delete" [ref=f3e71] [cursor=pointer]:
                - /url: "#"
    - generic [ref=f3e72]:
      - heading "Total" [level=2] [ref=f3e73]
      - heading "400" [level=3] [ref=f3e76]
      - button "Place Order" [ref=f3e77]
  - generic [ref=f3e79]:
    - generic [ref=f3e82]:
      - heading "About Us" [level=4] [ref=f3e83]
      - paragraph [ref=f3e84]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=f3e87]:
      - heading "Get in Touch" [level=4] [ref=f3e88]
      - paragraph [ref=f3e89]: "Address: 2390 El Camino Real"
      - paragraph [ref=f3e90]: "Phone: +440 123456"
      - paragraph [ref=f3e91]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=f3e95]
  - contentinfo [ref=f3e97]:
    - paragraph [ref=f3e98]: Copyright © Product Store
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
  38 |     expect(popuptext.message()).toBe('Product added.')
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
  49 | async orderplacingdetails(customername,usercountry,usercity,usercreditcard,purchasemonth,purchaseyear){
  50 |     await this.name.fill(customername)
  51 |     await this.country.fill(usercountry)
  52 |     await this.city.fill(usercity)
  53 |     await this.creditcard.fill(usercreditcard)
  54 |     await this.month.fill(purchasemonth)
> 55 |     await this.year.fill(purchaseyear)
     |                     ^ Error: locator.fill: value: expected string, got number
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