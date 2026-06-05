/*
Matn berilgan.
Har bir so'zning bosh harfini katta qiling.
Misol:
javascript backend developer
↓
Javascript Backend Developer
*/

let text = "javascript backend developer".split(" ")
for (let i = 0; i < text.length; i++){
    text[i] = text[i][0].toUpperCase() + text[i].slice(1)
}
text = text.join(" ").trim()
console.log(text)