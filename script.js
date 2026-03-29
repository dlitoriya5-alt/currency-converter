async function convert(){

let amount=document.getElementById("amount").value
let from=document.getElementById("fromCurrency").value
let to=document.getElementById("toCurrency").value

let result=document.getElementById("result")

result.innerText="Loading..."

try{

let response=await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`)

let data=await response.json()

let rate=data.rates[to]

let converted=amount*rate

result.innerText=amount+" "+from+" = "+converted+" "+to

}

catch(error){

result.innerText="Error fetching data"

}

}