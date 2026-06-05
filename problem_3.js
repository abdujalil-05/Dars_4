/*
Parol berilgan.
Parolda:
●
●
●
kamida 8 ta belgi
kamida 1 ta katta harf
kamida 1 ta son
mavjudligini tekshiring.
*/

let password = "Aa1234567@"
let check = true
if (password.length < 8) check = false
if (!/[A-Z]/.test(password)) check = false
if (!/\d/.test(password)) check = false
console.log(check ? "kuchli parol" : "kuchsiz parol")