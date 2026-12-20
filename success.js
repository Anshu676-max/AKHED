// AKHED ORDER SUCCESS SYSTEM

const orderId = document.getElementById("orderId");
const customerName = document.getElementById("customerName");
const customerPhone = document.getElementById("customerPhone");
const orderTotal = document.getElementById("orderTotal");

// GET LAST ORDER
const lastOrder = JSON.parse(
    localStorage.getItem("akhedLastOrder")
);

// CHECK ORDER
if (lastOrder) {

    orderId.textContent = lastOrder.id || "—";

    customerName.textContent =
        lastOrder.customerName || "—";

    customerPhone.textContent =
        lastOrder.customerPhone || "—";

    orderTotal.textContent =
        "₹" + Number(lastOrder.total || 0).toLocaleString("en-IN");

} else {

    orderId.textContent = "Not available";
    customerName.textContent = "—";
    customerPhone.textContent = "—";
    orderTotal.textContent = "₹0";

}