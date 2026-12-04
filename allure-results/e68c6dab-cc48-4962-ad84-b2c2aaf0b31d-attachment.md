# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Logoutpage.spec.js >> Logout
- Location: tests\Logoutpage.spec.js:5:1

# Error details

```
ReferenceError: Loginpage is not defined
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import { Logout } from '../pages/Logoutpage'
  3  | import data from '../util/Logincredentials.json' with {type :'json'}
  4  | 
  5  | test('Logout', async({page})=>{
  6  |  const username=data.validusername
  7  | const password=data.validpassword
> 8  | const logoutobj=new Loginpage(page)
     |                 ^ ReferenceError: Loginpage is not defined
  9  | await logoutobj.navigatetoapplication()
  10 | await logoutobj.logouttab()
  11 | 
  12 | })
```