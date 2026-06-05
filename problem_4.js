/*
Berilgan sonning raqamlari o'sish tartibida joylashganmi aniqlang.
Misol:
123489
→ true
125423
→ false
*/
let nums_1 = 123489
let nums_2 = 125423

console.log(nums_1.toString().split("").sort((a,b) => a - b).join("") == nums_1.toString())
console.log(nums_2.toString().split("").sort((a,b) => a - b).join("") == nums_2.toString())