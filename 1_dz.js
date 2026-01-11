var son=+prompt(  "Istalgan soningizni kiriting :)") 
while(isNaN(son) || son==0)
    son=+prompt(`Bu son emas iltimos son kiriting 😡`)


if(son%2==1)
    alert(`Bu toq son ✔️`)
else
    alert(`Bu juft son ✔️ `)
