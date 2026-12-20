// AKHED ADMIN PANEL
// DEMO LOGIN - NOT SECURE

const DEMO_USERNAME = "admin";
const DEMO_PASSWORD = "akhed123";

const loginSection = document.getElementById("loginSection");
const dashboard = document.getElementById("dashboard");

const loginForm = document.getElementById("loginForm");
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");

const imageInput = document.getElementById("productImage");
const imagePreview = document.getElementById("imagePreview");

// PRODUCT DATA
let products = JSON.parse(localStorage.getItem("akhedProducts")) || [];
let selectedImage = "";

// ORDER DATA
let orders = JSON.parse(localStorage.getItem("akhedOrders")) || [];

const orderList = document.getElementById("orderList");
const orderCount = document.getElementById("orderCount");


// IMAGE PREVIEW

imageInput.addEventListener("change", function() {

    const file = imageInput.files[0];

    if (!file) {
        selectedImage = "";
        imagePreview.hidden = true;
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image!");
        imageInput.value = "";
        return;
    }

    if (file.size > 700 * 1024) {
        alert("Image is too large! Please use an image under 700 KB.");

        imageInput.value = "";
        selectedImage = "";
        imagePreview.hidden = true;
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        selectedImage = event.target.result;

        imagePreview.src = selectedImage;
        imagePreview.hidden = false;

    };

    reader.readAsDataURL(file);

});


// LOGIN

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (
        username === DEMO_USERNAME &&
        password === DEMO_PASSWORD
    ) {

        loginSection.hidden = true;
        dashboard.hidden = false;

        displayProducts();
        displayOrders();

    } else {

        alert("Incorrect username or password!");

    }

});


// ADD PRODUCT

productForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("productName").value.trim();

    const price = Number(
        document.getElementById("productPrice").value
    );

    const stock = document.getElementById("productStock").value;

    if (!name || !Number.isFinite(price) || price <= 0) {
        alert("Please enter valid product details!");
        return;
    }

    if (!selectedImage) {
        alert("Please upload a product image!");
        return;
    }

    const newProduct = {
        id: Date.now(),
        name: name,
        price: price,
        stock: stock,
        image: selectedImage
    };

    products.push(newProduct);

    try {

        localStorage.setItem(
            "akhedProducts",
            JSON.stringify(products)
        );

    } catch (error) {

        products.pop();

        alert("Browser storage is full! Try a smaller image.");
        return;

    }

    displayProducts();

    productForm.reset();

    selectedImage = "";

    imagePreview.src = "";
    imagePreview.hidden = true;

    alert("Product added successfully!");

});


// DISPLAY PRODUCTS

function displayProducts() {

    productList.innerHTML = "";

    if (products.length === 0) {

        productList.textContent = "No products added yet.";
        return;

    }

    products.forEach(function(product) {

        const div = document.createElement("div");
        div.className = "admin-product";

        const info = document.createElement("div");

        if (product.image) {

            const image = document.createElement("img");

            image.src = product.image;
            image.alt = product.name;

            image.style.width = "90px";
            image.style.height = "90px";
            image.style.objectFit = "cover";
            image.style.marginBottom = "10px";

            info.appendChild(image);

        }

        const name = document.createElement("h3");
        name.textContent = product.name;

        const price = document.createElement("p");

        price.textContent =
            "₹" + product.price.toLocaleString("en-IN");

        const status = document.createElement("p");

        status.textContent =
            product.stock === "out-of-stock"
                ? "OUT OF STOCK"
                : "IN STOCK";

        status.style.color =
            product.stock === "out-of-stock"
                ? "#ff7777"
                : "#7bd88f";

        info.appendChild(name);
        info.appendChild(price);
        info.appendChild(status);

        // STOCK BUTTON

        const stockButton = document.createElement("button");

        stockButton.textContent =
            product.stock === "out-of-stock"
                ? "MARK IN STOCK"
                : "MARK OUT OF STOCK";

        stockButton.addEventListener("click", function() {
            toggleStock(product.id);
        });

        // DELETE BUTTON

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "DELETE";

        deleteButton.addEventListener("click", function() {
            deleteProduct(product.id);
        });

        div.appendChild(info);
        div.appendChild(stockButton);
        div.appendChild(deleteButton);

        productList.appendChild(div);

    });

}


// CHANGE STOCK

function toggleStock(id) {

    products = products.map(function(product) {

        if (product.id === id) {

            product.stock =
                product.stock === "out-of-stock"
                    ? "in-stock"
                    : "out-of-stock";

        }

        return product;

    });

    saveProducts();

}


// DELETE PRODUCT

function deleteProduct(id) {

    products = products.filter(function(product) {
        return product.id !== id;
    });

    saveProducts();

}


// SAVE PRODUCTS

function saveProducts() {

    try {

        localStorage.setItem(
            "akhedProducts",
            JSON.stringify(products)
        );

        displayProducts();

    } catch (error) {

        alert("Could not save product changes. Browser storage may be full.");

    }

}


// =================================
// ORDER MANAGEMENT SYSTEM
// =================================


// DISPLAY ORDERS

function displayOrders() {

    orderList.innerHTML = "";

    orderCount.textContent = orders.length;

    if (orders.length === 0) {

        orderList.textContent = "No orders received yet.";
        return;

    }

    orders
    .filter(function(order) {
        return order.status !== "Cancelled";
    })
    .forEach(function(order) {

        const div = document.createElement("div");

        div.className = "admin-order";

        // ORDER ID

        const heading = document.createElement("h3");

        heading.textContent = "ORDER #" + order.id;

        div.appendChild(heading);

        // CUSTOMER DETAILS

        const customer = document.createElement("p");

        customer.textContent =
            "Customer: " + order.customerName;

        const phone = document.createElement("p");

        phone.textContent =
            "Phone: " + order.customerPhone;

        const email = document.createElement("p");

        email.textContent =
            "Email: " + order.customerEmail;

        const address = document.createElement("p");

        address.textContent =
            "Address: " + order.customerAddress +
            ", " + order.customerCity +
            " - " + order.customerPincode;

        div.appendChild(customer);
        div.appendChild(phone);
        div.appendChild(email);
        div.appendChild(address);

        // ORDERED PRODUCTS

        const productsHeading = document.createElement("p");

        productsHeading.innerHTML = "<strong>Products:</strong>";

        div.appendChild(productsHeading);

        (order.items || []).forEach(function(item) {

            const itemInfo = document.createElement("p");

            itemInfo.textContent =
                item.name +
                " | Size: " + item.size +
                " | Quantity: " + item.quantity +
                " | ₹" + item.price.toLocaleString("en-IN");

            div.appendChild(itemInfo);

        });

        // TOTAL

        const total = document.createElement("p");

        total.innerHTML = "<strong>Total Amount: </strong>";

        total.textContent +=
            "₹" + order.total.toLocaleString("en-IN");

        div.appendChild(total);

        // ORDER DATE

        const date = document.createElement("p");

        date.textContent =
            "Order Date: " +
            new Date(order.createdAt).toLocaleString("en-IN");

        div.appendChild(date);

        // STATUS

        const status = document.createElement("span");

        status.className = "order-status";

        status.textContent =
            (order.status || "Pending").toUpperCase();

        div.appendChild(status);

        // ACTIONS

        const actions = document.createElement("div");

        actions.className = "order-actions";

        // CONFIRM BUTTON

        if (
            !["Cancelled", "Delivered"].includes(order.status)
        ) {

            const confirmButton = document.createElement("button");

            confirmButton.className = "confirm-order";

            confirmButton.textContent = "CONFIRM ORDER";

            confirmButton.addEventListener("click", function() {

                updateOrderStatus(order.id, "Confirmed");

            });

            actions.appendChild(confirmButton);

        }

        // STATUS SELECT

        if (order.status !== "Cancelled") {

            const select = document.createElement("select");

            select.className = "status-select";

            const statuses = [
                "Pending",
                "Confirmed",
                "Processing",
                "Shipped",
                "Out for Delivery",
                "Delivered"
            ];

            statuses.forEach(function(value) {

                const option = document.createElement("option");

                option.value = value;
                option.textContent = value;

                if (order.status === value) {
                    option.selected = true;
                }

                select.appendChild(option);

            });

            select.addEventListener("change", function() {

                updateOrderStatus(order.id, select.value);

            });

            actions.appendChild(select);

        }

        // CANCEL BUTTON

        if (
            order.status !== "Cancelled" &&
            order.status !== "Delivered"
        ) {

            const cancelButton = document.createElement("button");

            cancelButton.className = "cancel-order";

            cancelButton.textContent = "CANCEL ORDER";

            cancelButton.addEventListener("click", function() {

                const confirmCancel = confirm(
                    "Are you sure you want to cancel this order?"
                );

                if (confirmCancel) {

                    updateOrderStatus(order.id, "Cancelled");

                }

            });

            actions.appendChild(cancelButton);

        }

        div.appendChild(actions);

        orderList.appendChild(div);

    });

}


// UPDATE ORDER STATUS

function updateOrderStatus(id, newStatus) {

    orders = orders.map(function(order) {

        if (String(order.id) === String(id)) {

            order.status = newStatus;

        }

        return order;

    });

    try {

        localStorage.setItem(
            "akhedOrders",
            JSON.stringify(orders)
        );

        displayOrders();

    } catch (error) {

        alert("Could not save order status.");

    }

}


// LOGOUT

document.getElementById("logoutBtn").addEventListener("click", function() {

    dashboard.hidden = true;

    loginSection.hidden = false;

    loginForm.reset();

});