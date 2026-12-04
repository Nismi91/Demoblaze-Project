import {expect} from '@playwright/test'
export class Productselection{
 constructor(page){
 this.page=page
 this.product=page.locator('//a[text()="Samsung galaxy s6"]')
 this.addtocartclick=page.locator('//a[text()="Add to cart"]') 

 }
 async navigatetoapplication() { 
      await this.page.goto('https://www.demoblaze.com/')   
    }
 async productclickaction(){
   await this.product.click()
 }
 async producttocartaction(){
   await this.addtocartclick.click()
 }
 async assertionproductaddedtocart(){
     await this.page.on('dialog',async popuptext=>{
    expect(popuptext.message()).toBe('Product added')
    await popuptext.accept()
     })
    }
 
}
