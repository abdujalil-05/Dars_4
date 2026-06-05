/*
Matn berilgan.
Undagi eng uzun so'zni toping.
*/

let text = "Lorem Ipsum is simply dummy text of the printing and typesetting industry."
let max_word = ""
for(let word of text.split(" ")){
    if (max_word.length < word.length){
        max_word = word
    }
}
console.log(max_word)