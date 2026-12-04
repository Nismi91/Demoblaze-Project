 import {expect}from '@playwright/test'
 
  
 export class Loginpage{
 constructor(page){
 this.page=page 
 this.loginbutton1=page.locator('#login2')
 this.username=page.locator('#loginusername')
 this.password=page.locator('#loginpassword')
 this.loginbutton=page.locator('//button[text()="Log in"]')
 }
async navigatetoapplication() { 
      await this.page.goto('https://www.demoblaze.com/')   
    }
    async loginbuttontab(){
     await this.loginbutton1.click() 
    }

    async logindata(usernamevalue,passwordvalue)
    {
            
        await this.username.fill(usernamevalue)
        await this.password.fill(passwordvalue)
        
    } 
    async loginclick(){
         await this.loginbutton.click()
    }
        
        async assertionmethod(){
        await expect(this.page).toHaveURL('https://www.demoblaze.com')
    }

      
        async invalidcredentialalert(){
    await this.page.on('dialog',async popuptext=>{
    expect(popuptext.message()).toBe('Wrong password')
    await popuptext.accept()
    })
      }
   } 