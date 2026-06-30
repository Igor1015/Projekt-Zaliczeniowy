let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name: name, price: price });
    total += price;
    displayCart();
}

function displayCart() {
    const cartList = document.getElementById("cart-list");
    const totalElement = document.getElementById("total");

    cartList.innerHTML = "";

    cart.forEach((product, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${product.name} - ${product.price} zł 
        <button onclick="removeFromCart(${index})">Usuń</button>`;
        cartList.appendChild(li);
    });

    totalElement.textContent = total;
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    displayCart();
}

function clearCart() {
    cart = [];
    total = 0;
    displayCart();
}