let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Vendor Add Product
function addProduct(){
    let p = {
        id: Date.now(),
        title: title.value,
        desc: desc.value,
        price: price.value,
        category: category.value,
        image: image.value
    };

    products.push(p);
    localStorage.setItem("products",JSON.stringify(products));
    displayProducts();
}

// Display Products
function displayProducts(){
    let searchText = document.getElementById("search").value.toLowerCase();
    let html="";

    products
    .filter(p => p.title.toLowerCase().includes(searchText))
    .forEach(p=>{
        html+=`
        <div class="product">
            <b>${p.title}</b> - ₹${p.price}<br>
            ${p.category}<br>
            <button onclick="addToCart(${p.id})">Add to Cart</button>
            <button onclick="deleteProduct(${p.id})">Delete</button>
        </div>
        `;
    });

    document.getElementById("products").innerHTML = html;
}

// Delete Product
function deleteProduct(id){
    products = products.filter(p=>p.id!==id);
    localStorage.setItem("products",JSON.stringify(products));
    displayProducts();
}

// Add to Cart
function addToCart(id){
    let item = products.find(p=>p.id===id);
    cart.push(item);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();
}

// Display Cart
function displayCart(){
    let html="";
    cart.forEach((c,i)=>{
        html+=`
        <div>
            ${c.title} - ₹${c.price}
            <button onclick="removeCart(${i})">Remove</button>
        </div>`;
    });
    document.getElementById("cart").innerHTML=html;
}

// Remove from cart
function removeCart(i){
    cart.splice(i,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart();
}

// Checkout
function checkout(){
    if(cart.length===0){
        alert("Cart Empty");
        return;
    }

    let order = {
        id: Date.now(),
        items: [...cart],
        time: new Date().toLocaleString()
    };

    orders.push(order);
    cart=[];
    localStorage.setItem("orders",JSON.stringify(orders));
    localStorage.setItem("cart",JSON.stringify(cart));

    displayOrders();
    displayCart();
}

// Order History
function displayOrders(){
    let html="";
    orders.forEach(o=>{
        html+=`
        <div>
            <b>Order ID:</b> ${o.id}<br>
            Time: ${o.time}<br>
            Items: ${o.items.map(i=>i.title).join(", ")}
            <hr>
        </div>`;
    });
    document.getElementById("orders").innerHTML=html;
}

// Initial Load
displayProducts();
displayCart();
displayOrders();