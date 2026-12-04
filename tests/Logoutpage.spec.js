import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/loginpage'
import { Logout } from '../pages/Logoutpage'
import data from '../util/Logincredentials.json' with {type :'json'}

test('Logout', async({page})=>{
 const username=data.validusername
const password=data.validpassword
const login=new Loginpage(page)
const logoutobj=new Logout(page)
await logoutobj.navigatetoapplication()
await login.loginbuttontab()
await login.logindata(username,password)
await login.loginclick()
await logoutobj.logouttab()
await logoutobj.successfullogoutassertion()

})