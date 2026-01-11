var son=+prompt("Istalgan son kiriting")
while(isNaN(son) || son==0){
    son=+prompt("Bu son emas iltimos son kiriting")
}
var daraja=+prompt("Sonnig darajasini kiriting")
while(isNaN(daraja) || daraja==0){
    daraja=+prompt("Notog'ri kiritingiz,darajani boshqatan kiriting")
}
let a=son
for(i=1; i<daraja; i++)
    {console.log(`${a}*${son}=${a}`)
     a=a*son
}
console.log(`${a}*${son}=${a}`)
alert(`javob ${a}`)
alert(`Javobni aniqroq korish uchun consolni oching`)

