// AKHED STORE - DYNAMIC PRODUCTS

const productGrid = document.querySelector(".product-grid");

const adminProducts =
    JSON.parse(localStorage.getItem("akhedProducts")) || [];

adminProducts.forEach(function(product) {

    const card = document.createElement("a");

    card.href = "product.html?id=" + product.id;
    card.className = "product-card";

    // PRODUCT IMAGE
    const imageBox = document.createElement("div");
    imageBox.className = "product-image";

    if (product.image) {
        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;

        image.style.width = "100%";
        image.style.height = "100%";
        image.style.objectFit = "cover";

        imageBox.appendChild(image);
    } else {
        imageBox.textContent = "AKHED";
    }

    // STOCK BADGE
    const badge = document.createElement("span");

    if (product.stock === "out-of-stock") {
        badge.textContent = "OUT OF STOCK";
        badge.style.background = "#b83232";
    } else {
        badge.textContent = "IN STOCK";
        badge.style.background = "#287a42";
    }

    badge.style.position = "absolute";
    badge.style.top = "12px";
    badge.style.right = "12px";
    badge.style.padding = "7px 10px";
    badge.style.color = "white";
    badge.style.fontSize = "11px";
    badge.style.zIndex = "2";

    imageBox.style.position = "relative";
    imageBox.appendChild(badge);

    // PRODUCT INFORMATION
    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent =
        "₹" + Number(product.price).toLocaleString("en-IN");

    info.appendChild(name);
    info.appendChild(price);

    card.appendChild(imageBox);
    card.appendChild(info);

    productGrid.appendChild(card);

});
