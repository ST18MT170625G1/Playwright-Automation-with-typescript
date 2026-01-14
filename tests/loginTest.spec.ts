
// // import { test } from '@playwright/test';
// // import { Loginpage } from '../pages/loginpage';
// // import { ProductPage } from '../pages/deviceSelectionpage';
// // import { Payment } from '../pages/paymentdetailspage';

// // test("verify the Login Functionality", async ({ page }) => {

// //   const log = new Loginpage(page)
// //   const device = new ProductPage(page)
// //   const payment = new Payment(page)
// //   await page.goto("https://www.demoblaze.com/index.html");
// //   await log.Login("Ganesh@18", "Ganesh@18");
// //   await device.addDeviceToCart()
// //   await payment.enterpaymentDetails("Ganesh", "India", "Hyderabad", "1234567890123456", "05", "2025")
// // });
// import { test } from '@playwright/test';
// import { Loginpage } from '../pages/loginpage';
// import { ProductPage } from '../pages/deviceSelectionpage';
// import { Payment } from '../pages/paymentdetailspage';
// //import { readExcel } from '../utils/excelReader';
// import { readExcel } from '../utils/excelReader';


// test("verify the Login Functionality", async ({ page }) => {

//   const log = new Loginpage(page);
//   const device = new ProductPage(page);
//   const payment = new Payment(page);

  
//   const excelData: any = readExcel(
//     '../test-data/Payment-data.xlsx',
//     'Sheet1'
//   );

//   const pay = excelData[0]; 

//   await page.goto("https://www.demoblaze.com/index.html");
//   await log.Login("Ganesh@18", "Ganesh@18");
//   await device.addDeviceToCart();

  
//   await payment.enterpaymentDetails(
//     pay.name,
//     pay.country,
//     pay.city,
//     pay.card.toString(),   
//     pay.month.toString(),
//     pay.year.toString()
//   );
// });
import { test } from '@playwright/test';
import { Loginpage } from '../pages/loginpage';
import { ProductPage } from '../pages/deviceSelectionpage';
import { Payment } from '../pages/paymentdetailspage';

test("verify the Login Functionality", async ({ page }) => {

  const log = new Loginpage(page);
  const device = new ProductPage(page);
  const payment = new Payment(page);

  await page.goto("https://www.demoblaze.com/index.html");
  await log.Login("Ganesh@18", "Ganesh@18");
  await device.addDeviceToCart();
  await payment.enterPaymentDetailsFromExcel();
});


