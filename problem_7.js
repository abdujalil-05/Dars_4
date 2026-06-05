/*
Tasodifiy 8 belgili promo-kod yarating.
Namuna:
A7K9P2Q1
*/


let promocode = ""
while (promocode.length < 9) {
    let code = parseInt(promocode.length % 2 ? Math.random() * 10 : Math.random() * 100)
    if (code >= 65 && code <= 90) {
        promocode += String.fromCharCode(code)
    } else if ((code >= 0 && code <= 9) && promocode.length % 2) {
        promocode += code.toString()
    }
}
console.log(promocode)
