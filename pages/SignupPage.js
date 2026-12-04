import{expect} from '@playwright/test'

export class Signuppage{

constructor(page){
    this.page=page  
    this.signupbuttontab=page.locator('#signin2')
    this.username=page.locator('#sign-username')
    this.password=page.locator("#sign-password")
    this.signupbutton=page.locator('//button[text()="Sign up"]')
    this.closebutton=page.locator('#signInModal').getByText('Close')

}
async navigatetoapplication(){{}
    await this.page.goto('https://www.demoblaze.com/')
}

async signupdata(usernamevalue,passwordvalue){
await this.signupbuttontab.click()
 await  this.username.fill(usernamevalue)
 await this.password.fill(passwordvalue)
 await this.signupbutton.click()
}
async signupdataclose(usernamevalue,passwordvalue){
await this.signupbuttontab.click()
 await  this.username.fill(usernamevalue)
 await this.password.fill(passwordvalue)
 await this.closebutton.click()
}
async assertionalert(){
    await this.page.once('dialog',async popuptext=>{
    expect(popuptext.message()).toBe('Sign up successful')
    await popuptext.accept()
    })
} 
async successfulsignupassertion(){
await expect(this.page).toHaveURL('https://www.demoblaze.com')
}
}