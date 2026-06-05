/*
Berilgan sonning raqamlari ko'paytmasini hisoblang.
*/
let num = 13
let total = 1;
for (n of String(num)){
    total *= +n
}
console.log(total)