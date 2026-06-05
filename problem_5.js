/*
Matndagi barcha bo'shliqlar sonini hisoblang.
*/
let text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
console.log(text.length - (text.length - text.split(" ").length)-1)