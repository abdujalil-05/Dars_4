/*
Son berilgan.
Faqat birinchi va oxirgi raqamini almashtiring.
Misol:
12345
↓
52341
*/
let num = 12345
num = String(num)
let last = num[num.length-1]
num = num.replace(last, num[0])
num = num.replace(num[0], last)