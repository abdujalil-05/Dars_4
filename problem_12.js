/*
Matn ichidagi barcha sonlarni toping va yig'indisini hisoblang.
Misol:
Ali 20 yoshda va 5 yil tajribaga ega
↓
25
*/
let text = "Ali 20 yoshda va 5 yil tajribaga ega".split(" ")
let num = 0;
for (const word of text){
    if (parseInt(word)) num += parseInt(word)
}
console.log(num)