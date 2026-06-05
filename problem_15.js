/*
Matn palindrom ekanligini tekshiring.
*/
// let text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
let text = "aj aj"
text = text.split(" ")
let check = true
for (let i = 0; i < text.length / 2 + 1; i++) {
    if (text[i] != text[text.length - 1]) check = false
}
console.log(check)
