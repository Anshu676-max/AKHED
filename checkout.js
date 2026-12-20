// AKHED CHECKOUT SYSTEM

const cart = JSON.parse(localStorage.getItem("akhedCart")) || [];

const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");

const checkoutForm = document.getElementById("checkoutForm");
const placeOrderBtn = document.getElementById("placeOrderBtn");


// DISPLAY ORDER SUMMARY

function displayCheckout() {
    checkoutItems.innerHTML = "";

    if (cart.length === 0) {
        checkoutItems.innerHTML =
            `<p class="empty-cart">Your cart is empty.</p>`;

        checkoutTotal.textContent = "₹0";
        placeOrderBtn.disabled = true;
        placeOrderBtn.textContent = "CART IS EMPTY";
        return;
    }

    let total = 0;

    cart.forEach(function(item) {
        const itemTotal = Number(item.price) * Number(item.quantity);
        total += itemTotal;

        const div = document.createElement("div");
        div.className = "summary-item";

        const details = document.createElement("span");
        details.textContent =
            `${item.name} (${item.size}) × ${item.quantity}`;

        const price = document.createElement("strong");
        price.textContent =
            "₹" + itemTotal.toLocaleString("en-IN");

        div.appendChild(details);
        div.appendChild(price);

        checkoutItems.appendChild(div);
    });

    checkoutTotal.textContent =
        "₹" + total.toLocaleString("en-IN");
}


// PLACE ORDER

checkoutForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const order = {
        id: "AKHED-" + Date.now(),

        customerName:
            document.getElementById("customerName").value.trim(),

        customerEmail:
            document.getElementById("customerEmail").value.trim(),

        customerPhone:
            document.getElementById("customerPhone").value.trim(),

        customerAddress:
            document.getElementById("customerAddress").value.trim(),

        customerCity:
            document.getElementById("customerCity").value.trim(),

        customerPincode:
            document.getElementById("customerPincode").value.trim(),

        items: cart.map(function(item) {
            return { ...item };
        }),

        total: cart.reduce(function(sum, item) {
            return sum + Number(item.price) * Number(item.quantity);
        }, 0),

        status: "Pending",

        createdAt: new Date().toISOString()
    };


    try {
        const orders =
            JSON.parse(localStorage.getItem("akhedOrders")) || [];

        orders.push(order);

        localStorage.setItem(
            "akhedOrders",
            JSON.stringify(orders)
        );

        localStorage.setItem(
            "akhedLastOrder",
            JSON.stringify(order)
        );

        localStorage.removeItem("akhedCart");

        window.location.href = "success.html";

    } catch (error) {
        alert(
            "Order could not be saved. Please try again."
        );

        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = "PLACE ORDER";
    }
});


// INITIAL DISPLAY

displayCheckout();