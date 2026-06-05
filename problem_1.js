/*
Telefon raqami berilgan.
+998901234567
Natija:
+998 (90) 123-45-67
formatida chiqaring.
*/

let phone = "+998901234567"
console.log(`${phone.slice(0,4)} (${phone.slice(4,6)}) ${phone.slice(6,9)}-${phone.slice(9,11)}-${phone.slice(11,13)}`)