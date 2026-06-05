/*
Matndagi eng ko'p takrorlangan harfni toping.
*/

let text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry"
text = text.split(" ").join("")
let words_object = {}
let arr = []
for (const word of text){
    words_object[word] ? words_object[word] = words_object[word] + 1 : words_object[word] = 1
}
for (const [key, val] of Object.entries(words_object)){
    arr.push([val, key])
}
arr = arr.sort((a,b) => b[0] - a[0])
console.log(arr[0][1])