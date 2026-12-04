import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/loginpage'
import data from '../util/Logincredentials.json' with {type:'json'}



test('Login with valid credential', async({page})=>{
const usernamevalue=data.validusername
const passwordvalue=data.validpassword
const loginobj=new Loginpage(page)
await loginobj.navigatetoapplication()
await loginobj.loginbuttontab()
await loginobj.logindata(usernamevalue,passwordvalue)
await loginobj.assertionmethod()

})
 
test('Login with validusername and invalid password', async({page})=>{
const usernamevalue=data.validusername
const passwordvalue=data.invalidpassword
const loginobj=new Loginpage(page)
await loginobj.navigatetoapplication()
await loginobj.loginbuttontab()
await loginobj.logindata(usernamevalue,passwordvalue)
await loginobj.loginclick()
await loginobj.invalidcredentialalert()
await loginobj.assertionmethod()

})

test('Login with invalidusername and valid password', async({page})=>{
const usernamevalue=data.invalidusername
const passwordvalue=data.validpassword
const loginobj=new Loginpage(page)
await loginobj.navigatetoapplication()
await loginobj.loginbuttontab()
await loginobj.logindata(usernamevalue,passwordvalue)
await loginobj.loginclick()
await loginobj.invalidcredentialalert()
await loginobj.assertionmethod()

})
test('Login with invalidusername and invalid password', async({page})=>{
const usernamevalue=data.invalidusername
const passwordvalue=data.invalidpassword
const loginobj=new Loginpage(page)
await loginobj.navigatetoapplication()
await loginobj.loginbuttontab()
await loginobj.logindata(usernamevalue,passwordvalue)
await loginobj.loginclick()
await loginobj.invalidcredentialalert()
await loginobj.assertionmethod()

})



