
let cart = JSON.parse(localStorage.getItem("cart")) || [];



function addToCart(name,price){


cart.push({

name:name,
price:price

});


localStorage.setItem("cart",JSON.stringify(cart));


alert(name + " added to cart!");

}





function displayCart(){


let cartBox=document.getElementById("cartItems");

let total=0;


if(cartBox){


cartBox.innerHTML="";


cart.forEach((item,index)=>{


total += item.price;


cartBox.innerHTML += `

<div class="cart-item">

<h3>${item.name}</h3>

<p>$${item.price} GYD</p>

<button onclick="removeItem(${index})">
Remove
</button>


</div>

`;

});


document.getElementById("totalAmount").innerHTML=
"Total: $" + total + " GYD";


}


}





function removeItem(index){


cart.splice(index,1);


localStorage.setItem("cart",JSON.stringify(cart));


displayCart();


}





function checkout(){


let payment=document.querySelector(
'input[name="payment"]:checked'
);


if(!payment){

alert("Please select a payment method");

return;

}


alert(
"Payment selected: "
+ payment.value +
"\nThank you for shopping with Little Learners Digital Store!"
);


cart=[];

localStorage.removeItem("cart");


displayCart();


}






function goProducts(){

window.location.href="products.html";

}






function addProduct(){


let name=document.getElementById("productName").value;

let price=document.getElementById("productPrice").value;


if(name=="" || price==""){

alert("Please enter product details");

return;

}



let products =
JSON.parse(localStorage.getItem("products")) || [];



products.push({

name:name,
price:price

});



localStorage.setItem(
"products",
JSON.stringify(products)
);



alert("Product Added Successfully");


displayAdmin();


}





function displayAdmin(){


let box=document.getElementById("adminProducts");


let products =
JSON.parse(localStorage.getItem("products")) || [];



if(box){


box.innerHTML="";


products.forEach(product=>{


box.innerHTML +=`

<div class="cart-item">

<h3>${product.name}</h3>

<p>$${product.price} GYD</p>

</div>

`;

});


}


}





window.onload=function(){

displayCart();

displayAdmin();

};