
let allProducts = [...products];

let cart = [];

//showing
function showing(chacha) {
    let container = document.getElementById("product");
    container.innerHTML = "";

    chacha.forEach(p => {
        container.innerHTML += `
    <div class="col-6  col-sm-6 col-md-4 col-lg-3 mb-3">
        <div class="card p-3 text-center h-100">
            <img src="${p.image}" class="img-fluid   mb-1  " style=" height:200px; object-fit:contain;">
            <h6>${p.name}</h6>
            <p>₹${p.price}</p>
            <button class="btn btn-dark w-100" onclick="addToCart(${p.id})">Add</button>
        </div>
    </div>`;
    });
}
showing(allProducts)



// Category wise 
function showAll() {
    allProducts = [...products];

    showing(allProducts);
}
function showWomen() {

    allProducts = products.filter(function (p) {
        return p.category === "women";
    });

    showing(allProducts);
}
function showMen() {

    allProducts = products.filter(function (p) {
        return p.category === "men";
    });

    showing(allProducts);
}
function showKids() {

    allProducts = products.filter(function (p) {
        return p.category === "kids";
    });

    showing(allProducts);
}



//sorting
function Sorting(type) {

    let sortingProducts = [...allProducts];
    if (type === "low") {
        sortingProducts.sort((a, b) => a.price - b.price);
    }

    else if (type === "high") {
        sortingProducts.sort((a, b) => b.price - a.price);
    }

    else if (type === "name") {
        sortingProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    showing(sortingProducts);
}



//side cart open and close 
const cartBox = document.querySelector("#cart-box");
const sideCart = document.querySelector(".side-cart")
const Closing = document.querySelector(".closed")
const productList = document.querySelector(".productList")
const quantity = document.querySelector(".quantity")
const total = document.querySelector(".total")


cartBox.addEventListener("click", () => {
    sideCart.classList.add("side-cart-active");
});


Closing.addEventListener("click", () => {
    sideCart.classList.remove("side-cart-active");
});






function addToCart(id) {
    let product = products.find(p => p.id === id);
    cart.push(product);
    reloadCart();
}


function reloadCart() {

    productList.innerHTML = "";
    let totalPrice = 0;
    cart.forEach((item, index) => {
        totalPrice += item.price;
        let li = document.createElement("li");
        li.innerHTML = `
        <img src="${item.image}">
        <div>${item.name}</div>
        <div>${item.price}</div>
        <button onclick="removeItem(${index})">X</button>
        `;
        productList.appendChild(li);
    })




    quantity.innerHTML = cart.length;
    total.innerHTML = totalPrice;
}

function removeItem(index) {
    cart.splice(index, 1);
    reloadCart();
}

//searching
const search = document.getElementById("search");
search.addEventListener("keyup", function () {
    let value = search.value.toLowerCase();
    let data = allProducts.filter(p =>
        p.name.toLowerCase().includes(value)
    );
    showing(data);

});



