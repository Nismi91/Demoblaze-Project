import {expect} from '@playwright/test'
export class Productpurchase{
 constructor(page){
 this.page=page
 this.product=page.locator('//a[text()="Nokia lumia 1520"]')
 this.addtocartclick=page.locator('//a[text()="Add to cart"]') 
 this.cartbutton=page.locator('//a[text()="Cart"]')
 this.placeorderbutton=page.locator('//button[text()="Place Order"]') 
 this.name=page.locator('#name')
 this.country=page.locator('#country')
 this.city=page.locator('#city')
 this.creditcard=page.locator('//label[text()="Credit card:"]')
 this.month=page.locator('#month')
 this.year=page.locator('//label[text()="Year:"]')
 this.purchasebutton=page.locator('//button[text()="Purchase"]')
// monitor
 this.monitorscategory=page.locator('//a[text()="Monitors"]')
 this.applemonitor=page.locator('//a[text()="Apple monitor 24"]')

}
async navigatetoapplication() { 
      await this.page.goto('https://www.demoblaze.com/')   
    }
async productselection(){
   await this.product.click()
 }
 async monitorscategoryselection(){
    await this.monitorscategory.click()
 }
 async Monitorcarted(){
    await this.applemonitor.click()
 }
 async addingtocart(){
    await this.addtocartclick.click()
 }
 async assertionproductaddedtocart(){
     await this.page.on('dialog',async popuptext=>{
    expect(popuptext.message()).toBe('Product added.')
    await popuptext.accept()
     })
    }
     async cartaction(){
    await this.cartbutton.click()
 }
async orderplacing(){
 await this.placeorderbutton.click()

}
async orderplacingdetails(customername,usercountry,usercity,usercreditcard,purchasemonth,purchaseyear){
    await this.name.fill(customername)
    await this.country.fill(usercountry)
    await this.city.fill(usercity)
    await this.creditcard.fill(usercreditcard)
    await this.month.fill(purchasemonth)
    await this.year.fill(purchaseyear)
}

async purchaseaction(){
  await this.purchasebutton.click()
}
async successfullproductpurchase(){
 await expect(this.page.getByText('Thank you for your purchase!')).toBeVisible()
}
}