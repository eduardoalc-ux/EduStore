// PRODUCTOS ELECTRONICOS


let products = [

{
name:"Laptop Gamer",
price:40000,
img:"https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
},

{
name:"Audífonos Bluetooth",
price:450,
img:"https://images.unsplash.com/photo-1580894908361-967195033215"
},

{
name:"Mouse Gamer RGB",
price:800,
img:"https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7"
},

{
name:"Teclado Mecánico",
price:500,
img:"https://images.unsplash.com/photo-1519389950473-47ba0277781c"
},

{
name:"Monitor 24 pulgadas",
price:8000,
img:"https://images.unsplash.com/photo-1587202372775-e229f172b9d7"
},

{
name:"Tablet Samsung",
price:10000,
img:"https://images.unsplash.com/photo-1587033411391-5d9e51cce126"
},

{
name:"Smartwatch",
price:900,
img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12"
},

{
name:"Disco SSD 1TB",
price:1200,
img:"https://images.unsplash.com/photo-1597872200969-2b65d56bd16b"
},

{
name:"Memoria RAM 16GB",
price:1100,
img:"https://images.unsplash.com/photo-1562976540-1502c2145186"
},

{
name:"Webcam HD",
price:1500,
img:"https://images.unsplash.com/photo-1587829741301-dc798b83add3"
}

]


// FUNCION DE REGISTRARSE


function register(){

let name = document.getElementById("name").value.trim()
let email = document.getElementById("email").value.trim()
let password = document.getElementById("password").value.trim()

let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

if(name.length < 3){

alert("El nombre debe tener al menos 3 caracteres")
return

}

if(!emailRegex.test(email)){

alert("Ingresa un email válido")
return

}

if(password.length < 4){

alert("La contraseña debe tener mínimo 4 caracteres")
return

}

let user={name,email,password}

localStorage.setItem("user",JSON.stringify(user))

alert("Usuario registrado correctamente")

window.location="login.html"

}



// FUNCION DE LOGIN


function login(){

let email=document.getElementById("email").value.trim()
let password=document.getElementById("password").value.trim()

if(email=="" || password==""){

alert("Completa todos los campos")

return

}

let user=JSON.parse(localStorage.getItem("user"))

if(!user){

alert("Primero debes registrarte")

return

}

if(user.email===email && user.password===password){

localStorage.setItem("session","active")

alert("Bienvenido "+user.name)

window.location="index.html"

}else{

alert("Email o contraseña incorrectos")

}

}



//PARA MOSTRAR USUARIO LOGUEADO


let userArea = document.getElementById("userArea")

let user = JSON.parse(localStorage.getItem("user"))

if(userArea){

if(user){

userArea.innerHTML =
"Hola, "+user.name+" <button onclick='logout()'>Cerrar sesión</button>"

}else{

userArea.innerHTML =
"<button onclick=\"location.href='login.html'\">Login</button>"

}

}




// PARA CERRAR SESION


function logout(){

localStorage.removeItem("user")
localStorage.removeItem("session")

location.reload()

}



// PARA MOSTRAR PRODUCTOS


let productContainer = document.getElementById("productos")

function showProducts(list){

if(!productContainer) return

productContainer.innerHTML=""

list.forEach(p=>{

productContainer.innerHTML+=`

<div class="card">

<img src="${p.img}" class="productImg">

<h3>${p.name}</h3>

<p>$${p.price}</p>

<button onclick="addCart('${p.name}',${p.price})">
Agregar al carrito
</button>

</div>

`

})

}

showProducts(products)




// PARA ELBUSCADOR DE PRODUCTOS


function searchProduct(){

let value = document.getElementById("search").value.toLowerCase()

let filtered = products.filter(p =>
p.name.toLowerCase().includes(value)
)

showProducts(filtered)

}



// PARA AGREGAR PRODUCTOS AL CARRITO


function addCart(name,price){

let session = localStorage.getItem("session")

if(!session){

alert("Debes iniciar sesión para agregar productos al carrito")

window.location="login.html"

return

}

let cart = JSON.parse(localStorage.getItem("cart")) || []

cart.push({name,price})

localStorage.setItem("cart",JSON.stringify(cart))

alert("Producto agregado al carrito")

}




// VER LOS PRODUCTOA AGREGADOS AL CARRITO


function goCart(){

window.location = "cart.html"

}



// BOTON PARA VOLVER AL INICIO


function goHome(){

window.location = "index.html"

}




// PARA MOSTRAR CARRITO


let cartItems = document.getElementById("cartItems")

if(cartItems){

let cart = JSON.parse(localStorage.getItem("cart")) || []

let total = 0

cart.forEach((item,index)=>{

cartItems.innerHTML += `

<tr>

<td>${item.name}</td>

<td>$${item.price}</td>

<td>
<button onclick="removeItem(${index})">❌</button>
</td>

</tr>

`

total += item.price

})

document.getElementById("total").innerText =
"Total: $" + total

}




// PARA ELIMINAR PRODUCTO DEL CARRITO


function removeItem(index){

let cart = JSON.parse(localStorage.getItem("cart"))

cart.splice(index,1)

localStorage.setItem("cart", JSON.stringify(cart))

location.reload()

}



// PARA VACIAR CARRITO


function clearCart(){

localStorage.removeItem("cart")

location.reload()

}