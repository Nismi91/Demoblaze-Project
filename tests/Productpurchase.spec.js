import {test,expect} from '@playwright/test'
import { Loginpage } from '../pages/loginpage'
import data from '../util/Logincredentials.json' with {type : 'json'}
import details from '../util/Purchasedetails.json' with {type: 'json'}
import { Productpurchase } from '../pages/Productpurchasepage'


test.only('Purchasing a product under phones', async({page})=>{
const username=data.validusername
const password=data.validpassword
const customername=details.name
const usercountry=details.country
const usercity=details.city 
const usercreditcard=details.creditcard
const purchasemonth=details.month
const purchaseyear=details.year
const loginobj=new Loginpage(page)
const purchaseobj=new Productpurchase(page)
await purchaseobj.navigatetoapplication()
await loginobj.loginbuttontab()
await loginobj.logindata(username,password)
await loginobj.loginclick()
await purchaseobj.productselection()
await purchaseobj.addingtocart()
await purchaseobj.assertionproductaddedtocart()
await purchaseobj.cartaction()
await purchaseobj.orderplacing()
await purchaseobj.orderplacingdetails(customername,usercountry,usercity,usercreditcard,purchasemonth,purchaseyear)
await purchaseobj.purchaseaction()
await purchaseobj.successfullproductpurchase()
})
test('Purchasing a product under monitors', async({page})=>{
const username=data.validusername
const password=data.validpassword
const customername=details.name
const usercountry=details.country
const usercity=details.city
const usercreditcard=details.creditcard
const purchasemonth=details.month
const purchaseyear=details.year
const loginobj=new Loginpage(page)
const purchaseobj=new Productpurchase(page)
await purchaseobj.navigatetoapplication()
await loginobj.loginbuttontab()
await loginobj.logindata(username,password)
await loginobj.loginclick()
await purchaseobj.monitorscategoryselection()
await purchaseobj.Monitorcarted() 
await purchaseobj.addingtocart()
await purchaseobj.assertionproductaddedtocart()
await purchaseobj.cartaction()
await purchaseobj.orderplacing()
await purchaseobj.orderplacingdetails(customername,usercountry,usercity,usercreditcard,purchasemonth,purchaseyear)
await purchaseobj.purchaseaction()
await purchaseobj.successfullproductpurchase()

}) 