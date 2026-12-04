 import {test,expect} from '@playwright/test'
 import { Signuppage } from '../pages/SignupPage'
 import signupdata from '../util/Signupcredentials.json' with {type : 'json'}
 


 test('signup with Data',async({page})=>{
 const signup=new Signuppage(page)
 const usernamevalue=signupdata.signupname
 const passwordvalue=signupdata.signuppassword
 await signup.navigatetoapplication()
 await signup.signupdata(usernamevalue,passwordvalue)
 await signup.assertionalert()
 await signup.successfulsignupassertion()
}) 
  test.only('signup enter data and close',async({page})=>{
 const signup1=new Signuppage(page)
 const usernamevalue=signupdata.signupname
 const passwordvalue=signupdata.signuppassword
 await signup1.navigatetoapplication()
 await signup1.signupdataclose(usernamevalue,passwordvalue)

 })
 
 


 

 
  

  

