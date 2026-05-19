let total=0;

function addCart(name,price){

let li=document.createElement("li");

li.innerHTML=name+" - ₹"+price;

document
.getElementById("cart")
.appendChild(li);

total+=price;

document
.getElementById("total")
.innerText=total;

}

function checkout(){

if(total===0){

alert("Cart Empty");

}

else{

alert("Order Placed!");

}

}