let cart=[];
let orders=[];

const cartDiv=document.getElementById("cart");

document.getElementById("cartBtn").onclick=()=>{
cartDiv.style.right="0";
}

// Hamburger menu toggle
document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
    });
});

// Animation on scroll for cards
const cards = document.querySelectorAll('.card');
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

cards.forEach(card => observer.observe(card));

function closeCart(){
cartDiv.style.right="-400px";
}

function addToCart(name,price){
let item=cart.find(p=>p.name===name);
if(item){item.qty++;}
else{cart.push({name,price,qty:1});}
renderCart();
}

function renderCart(){
let cartItems=document.getElementById("cartItems");
let total=0;
cartItems.innerHTML="";

cart.forEach((item,i)=>{
total+=item.price*item.qty;
cartItems.innerHTML+=`
<p>${item.name} 
<button onclick="decrease(${i})">-</button>
${item.qty}
<button onclick="increase(${i})">+</button>
</p>`;
});

document.getElementById("total").innerText=total;
document.getElementById("cartCount").innerText=cart.length;
}

function increase(i){cart[i].qty++;renderCart();}
function decrease(i){
cart[i].qty--;
if(cart[i].qty<=0)cart.splice(i,1);
renderCart();
}

function validateOrder(){
let name=document.getElementById("clientName").value;
let phone=document.getElementById("clientPhone").value;
let address=document.getElementById("clientAddress").value;

if(!name||!phone||!address){
alert("Veuillez remplir toutes les informations");
return;
}

orders.push({name,phone,address,cart});

localStorage.setItem("orders",JSON.stringify(orders));

cart=[];
renderCart();
closeCart();
showOrders();

alert("Commande envoyée avec succès !");
}

function showOrders(){
let list=document.getElementById("ordersList");
list.innerHTML="";
let data=JSON.parse(localStorage.getItem("orders"))||[];

data.forEach(o=>{
list.innerHTML+=`
<div>
<b>${o.name}</b><br>
Tel: ${o.phone}<br>
Adresse: ${o.address}<br>
Produits: ${o.cart.map(p=>p.name+" x"+p.qty).join(", ")}
</div>`;
});
}

showOrders();

const ADMIN_PASSWORD = "parfun25"; // change ce mot de passe

function checkAdmin(){
    let pass = document.getElementById("adminPass").value;

    if(pass === ADMIN_PASSWORD){
        document.getElementById("loginBox").style.display="none";
        document.getElementById("ordersBox").style.display="block";
        showOrders();
    }else{
        alert("Mot de passe incorrect");
    }
}

