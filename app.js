const databaseURL = "https://burgeryay-3df44-default-rtdb.firebaseio.com/"

let lastCount = 0

function sendOrder(){

let order = document.getElementById("orderBox").value

fetch(databaseURL+"orders.json",{
method:"POST",
body:JSON.stringify(order)
})

alert("Order Sent!")

}

function askTime(){
alert("Cooker has been asked!")
}

function sendTime(){

let t = document.getElementById("timeBox").value

fetch(databaseURL+"time.json",{
method:"PUT",
body:JSON.stringify(t)
})

}

async function checkTime(){

let res = await fetch(databaseURL+"time.json")
let t = await res.json()

if(t){
document.getElementById("timeText").innerText =
"⏱ Time remaining: " + t
}

}

async function loadOrders(){

let res = await fetch(databaseURL+"orders.json")
let data = await res.json()

let list = document.getElementById("orders")

if(!list) return

list.innerHTML = ""

let count = 0

for(let key in data){

let li = document.createElement("li")
li.innerText = data[key]
list.appendChild(li)

count++

}

document.getElementById("count").innerText = count

if(count > lastCount){
let ding = document.getElementById("ding")
if(ding) ding.play()
}

lastCount = count

}

function clearOrders(){

fetch(databaseURL+"orders.json",{
method:"DELETE"
})

}