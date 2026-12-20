// AKHED SHOPPING CART

let cart = JSON.parse(localStorage.getItem("akhedCart")) || [];

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");

// DISPLAY CART
function displayCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
        totalPrice.textContent = "₹0";
        return;
    }

    let total = 0;

    cart.forEach(function(item, index) {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        // PRODUCT IMAGE
        const image = document.createElement("img");

        image.className = "cart-product-image";
        image.alt = item.name;

        if (item.image) {
            image.src = item.image;
        } else {
            image.alt = "Product image unavailable";
        }

        // PRODUCT INFORMATION
        const info = document.createElement("div");
        info.className = "item-info";

        const name = document.createElement("h3");
        name.textContent = item.name;

        const size = document.createElement("p");
        size.textContent = "Size: " + item.size;

        const price = document.createElement("p");
        price.textContent =
            "₹" + item.price.toLocaleString("en-IN") + " each";

        info.appendChild(name);
        info.appendChild(size);
        info.appendChild(price);

        // QUANTITY AND REMOVE BUTTONS
        const actions = document.createElement("div");
        actions.className = "item-actions";

        const minus = document.createElement("button");
        minus.textContent = "−";
        minus.addEventListener("click", function() {
            changeQuantity(index, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.addEventListener("click", function() {
            changeQuantity(index, 1);
        });

        const remove = document.createElement("button");
        remove.className = "remove-btn";
        remove.textContent = "REMOVE";

        remove.addEventListener("click", function() {
            removeItem(index);
        });

        actions.appendChild(minus);
        actions.appendChild(quantity);
        actions.appendChild(plus);
        actions.appendChild(remove);

        div.appendChild(image);
        div.appendChild(info);
        div.appendChild(actions);

        cartItems.appendChild(div);

    });

    totalPrice.textContent =
        "₹" + total.toLocaleString("en-IN");
}

// CHANGE QUANTITY
function changeQuantity(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
}

// REMOVE PRODUCT
function removeItem(index) {

    cart.splice(index, 1);

    saveCart();
}

// SAVE CART
function saveCart() {

    localStorage.setItem("akhedCart", JSON.stringify(cart));

    displayCart();
}

// CHECKOUT
document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";

});

// INITIAL DISPLAY
displayCart();