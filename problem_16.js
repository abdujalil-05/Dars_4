/*
Ism va familiyadan login yarating.
Misol:
Ali Valiyev
↓
a.valiyev
*/

let full_name = "Ali Valiyev"
full_name = full_name.split(" ")
let new_name = full_name[0][0].toLowerCase() + "." + full_name[1][0].toLowerCase() + full_name[1].slice(1)
console.log(new_name)