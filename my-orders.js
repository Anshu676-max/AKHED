// AKHED CUSTOMER ORDER SYSTEM

const lookupForm = document.getElementById("lookupForm");
const lookupPhone = document.getElementById("lookupPhone");
const ordersContainer = document.getElementById("ordersContainer");


// GET ORDERS

function getOrders() {
    return JSON.parse(localStorage.getItem("akhedOrders")) || [];
}


// ESTIMATED DELIVERY DATE

function getDeliveryDate(createdAt) {

    const date = new Date(createdAt);

    date.setDate(date.getDate() + 7);

    return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}


// ORDER TRACKING TIMELINE

function createTracking(order) {

    const statuses = [
        "Pending",
        "Confirmed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    const currentStatus = order.status || "Pending";

    const tracking = document.createElement("div");
    tracking.className = "order-tracking";

    const title = document.createElement("h3");
    title.textContent = "ORDER TRACKING";

    tracking.appendChild(title);

    if (currentStatus === "Cancelled") {

        const cancelled = document.createElement("p");

        cancelled.className = "tracking-cancelled";
        cancelled.textContent = "THIS ORDER HAS BEEN CANCELLED";

        tracking.appendChild(cancelled);

        return tracking;
    }

    const currentIndex = statuses.indexOf(currentStatus);

    statuses.forEach(function(value, index) {

        const step = document.createElement("div");

        step.className = "tracking-step";

        if (index <= currentIndex) {
            step.classList.add("completed");
        }

        const circle = document.createElement("div");
        circle.className = "tracking-circle";

        circle.textContent = index <= currentIndex ? "✓" : (index + 1);

        const label = document.createElement("span");
        label.textContent = value.toUpperCase();

        step.appendChild(circle);
        step.appendChild(label);

        tracking.appendChild(step);

    });

    return tracking;

}


// DISPLAY ORDERS

function displayCustomerOrders(phone) {

    ordersContainer.innerHTML = "";

    const orders = getOrders();

    const customerOrders = orders.filter(function(order) {
        return order.customerPhone === phone;
    });

    if (customerOrders.length === 0) {

        ordersContainer.textContent =
            "No orders found for this phone number.";

        ordersContainer.className = "empty-message";

        return;

    }

    ordersContainer.className = "";

    customerOrders.reverse().forEach(function(order) {

        const card = document.createElement("div");
        card.className = "customer-order";


        // ORDER ID

        const heading = document.createElement("h2");

        heading.textContent = "ORDER #" + order.id;

        card.appendChild(heading);


        // STATUS

        const status = document.createElement("span");

        status.className = "customer-status";
        status.textContent = order.status || "Pending";

        card.appendChild(status);


        // TRACKING TIMELINE

        card.appendChild(createTracking(order));


        // ORDER DATE

        const orderDate = document.createElement("p");

        orderDate.textContent =
            "Order Date: " +
            new Date(order.createdAt).toLocaleDateString("en-IN");

        card.appendChild(orderDate);


        // PRODUCTS

        const productHeading = document.createElement("p");

        productHeading.textContent = "YOUR PRODUCTS:";

        card.appendChild(productHeading);

        (order.items || []).forEach(function(item) {

            const product = document.createElement("p");

            product.textContent =
                item.name +
                " | Size: " + item.size +
                " | Quantity: " + item.quantity;

            card.appendChild(product);

        });


        // TOTAL

        const total = document.createElement("p");

        total.textContent =
            "Total Amount: ₹" +
            Number(order.total).toLocaleString("en-IN");

        card.appendChild(total);


        // DELIVERY DATE

        const deliveryBox = document.createElement("div");

        deliveryBox.className = "delivery-info";

        const deliveryLabel = document.createElement("span");

        deliveryLabel.textContent = "ESTIMATED DELIVERY";

        const deliveryDate = document.createElement("strong");

        deliveryDate.textContent =
            ["Cancelled", "Delivered"].includes(order.status)
                ? order.status
                : getDeliveryDate(order.createdAt);

        deliveryBox.appendChild(deliveryLabel);
        deliveryBox.appendChild(deliveryDate);

        card.appendChild(deliveryBox);


        // CANCEL ORDER BUTTON

        if (
            ["Pending", "Confirmed"].includes(order.status)
        ) {

            const cancelButton = document.createElement("button");

            cancelButton.className = "cancel-customer-order";

            cancelButton.textContent = "CANCEL ORDER";

            cancelButton.addEventListener("click", function() {

                const confirmCancel = confirm(
                    "Are you sure you want to cancel this order?"
                );

                if (confirmCancel) {
                    cancelCustomerOrder(order.id, phone);
                }

            });

            card.appendChild(cancelButton);

        }

        ordersContainer.appendChild(card);

    });

}


// CUSTOMER CANCEL ORDER

function cancelCustomerOrder(orderId, phone) {

    let orders = getOrders();

    orders = orders.map(function(order) {

        if (
            String(order.id) === String(orderId) &&
            order.customerPhone === phone &&
            ["Pending", "Confirmed"].includes(order.status)
        ) {

            order.status = "Cancelled";

        }

        return order;

    });

    try {

        localStorage.setItem(
            "akhedOrders",
            JSON.stringify(orders)
        );

        displayCustomerOrders(phone);

        alert("Your order has been cancelled.");

    } catch (error) {

        alert("Unable to cancel order. Please try again.");

    }

}


// SEARCH ORDERS

lookupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const phone = lookupPhone.value.trim();

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Please enter a valid 10-digit phone number.");
        return;

    }

    displayCustomerOrders(phone);

});