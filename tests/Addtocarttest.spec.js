import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/loginpage'
import { Productselection } from '../pages/Addtocartpage'
import data from '../util/Logincredentials.json' with {type: 'json'}

test('add to cart', async({page})=>{

const username=data.validusername
const password=data.validpassword
const login=new Loginpage(page)
const product=new Productselection(page)
await product.navigatetoapplication()
await login.loginbuttontab()
await login.logindata(username,password)
await login.loginclick()
await product.productclickaction()
await product.producttocartaction()
await product.assertionproductaddedtocart()
})



