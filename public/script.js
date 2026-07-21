// =============================
// API URL
// =============================

const API_URL = "http://localhost:5000/api";



// =============================
// Register User
// =============================

async function registerUser(){

    try{

        const name =
        document.getElementById("name").value;

        const email =
        document.getElementById("email").value;

        const password =
        document.getElementById("password").value;



        const response = await fetch(
            `${API_URL}/auth/register`,
            {

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({
                    name,
                    email,
                    password
                })

            }
        );


        const data =
        await response.json();


        alert(data.message);



        if(response.ok){

            window.location.href="login.html";

        }


    }
    catch(error){

        console.log(error);

        alert("Server Error");

    }

}







// =============================
// Login User
// =============================

async function loginUser(){

    try{


        const email =
        document.getElementById("email").value;


        const password =
        document.getElementById("password").value;



        const response =
        await fetch(

            `${API_URL}/auth/login`,

            {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify({

                email,
                password

            })


            }

        );



        const data =
        await response.json();



        console.log(data);



        if(response.ok){


            localStorage.setItem(
                "token",
                data.token
            );



            alert("Login Successful");



            window.location.href =
            "products.html";


        }

        else{


            alert(
                data.message || "Login Failed"
            );


        }


    }
    catch(error){


        console.log(error);


        alert(
            "Server Connection Error"
        );


    }


}







// =============================
// Load Products
// =============================


async function loadProducts(){


    try{


        const response =
        await fetch(
            `${API_URL}/products`
        );



        const products =
        await response.json();



        const container =
        document.getElementById("products");



        if(!container)
        return;



        container.innerHTML="";



        products.forEach(product=>{


            container.innerHTML += `


            <div class="product-card">


            <img src="${product.image || 'https://via.placeholder.com/200'}">


            <h3>
            ${product.name}
            </h3>


            <p>
            ₹${product.price}
            </p>


            <button onclick="addToCart('${product._id}')">

            Add To Cart

            </button>


            </div>


            `;


        });



    }
    catch(error){

        console.log(error);

    }


}







// =============================
// Add To Cart
// =============================


function addToCart(id){


    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    cart.push(id);



    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );



    alert(
        "Product Added To Cart"
    );


}







// =============================
// Load Cart
// =============================


function loadCart(){


    const container =
    document.getElementById("cart");


    if(!container)
    return;



    const cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    if(cart.length===0){


        container.innerHTML =
        "<h3>Cart Empty</h3>";


        return;

    }



    container.innerHTML="";



    cart.forEach(item=>{


        container.innerHTML += `


        <div class="cart-item">


        <h3>
        Product ID : ${item}
        </h3>


        <button onclick="removeCart('${item}')">

        Remove

        </button>


        </div>


        `;


    });


}







// =============================
// Remove Cart
// =============================


function removeCart(id){


    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    cart =
    cart.filter(
        item=>item!==id
    );



    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );



    loadCart();


}







// =============================
// Checkout
// =============================


async function checkout(){


    const token =
    localStorage.getItem("token");



    if(!token){

        alert("Please Login First");

        window.location.href="login.html";

        return;

    }



    const cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];



    const response =
    await fetch(

        `${API_URL}/orders`,

        {

        method:"POST",

        headers:{

            "Content-Type":"application/json",

            "Authorization":
            `Bearer ${token}`

        },


        body:JSON.stringify({

            products:cart

        })


        }

    );



    const data =
    await response.json();



    alert(data.message);


}







// =============================
// Load Orders
// =============================


async function loadOrders(){


    const token =
    localStorage.getItem("token");



    const response =
    await fetch(

        `${API_URL}/orders`,

        {

        headers:{

            "Authorization":
            `Bearer ${token}`

        }

        }

    );



    const orders =
    await response.json();



    const container =
    document.getElementById("orders");



    if(!container)
    return;



    container.innerHTML="";



    orders.forEach(order=>{


        container.innerHTML += `


        <div class="order-card">


        <h3>
        Order ID:
        ${order._id}
        </h3>


        <p>
        Status:
        ${order.status}
        </p>


        </div>


        `;


    });


}







// =============================
// Logout
// =============================


function logout(){


    localStorage.removeItem("token");


    window.location.href="login.html";


}







// =============================
// Page Load
// =============================


document.addEventListener(
"DOMContentLoaded",
()=>{


    if(
    window.location.pathname.includes("products.html")
    ){

        loadProducts();

    }



    if(
    window.location.pathname.includes("cart.html")
    ){

        loadCart();

    }



    if(
    window.location.pathname.includes("orders.html")
    ){

        loadOrders();

    }


});