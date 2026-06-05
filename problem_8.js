/*
Berilgan sonning barcha raqamlari har xil ekanligini tekshiring.
Misol:
12345
→ true
12341
→ false
*/

let num = 123453
num = num.toString().split("").sort((a,b) => a - b)
let check = true
for(let i = 0; i < num.length -1; i++){
    if (num[i] == num[i+1]) check = false
}
console.log(check)