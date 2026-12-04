import {expect} from '@playwright/test'
export class Logout{
constructor (page){
this.page=page
this.logoutbutton=page.locator('//a[text()="Log out"]')
}

 async navigatetoapplication() { 
      await this.page.goto('https://www.demoblaze.com/')   
    }

async logouttab(){
await this.logoutbutton.click()
}
async successfullogoutassertion(){
await expect(this.page).toHaveURL('https://www.demoblaze.com/index.html')
}

}