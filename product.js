// AKHED PRODUCT DETAILS

const defaultProducts = {
    shadow: {
        id: "shadow",
        name: "SHADOW BAGGY JEANS",
        price: 2799,
        stock: "in-stock"
    },

    urban: {
        id: "urban",
        name: "URBAN BLUE BAGGY",
        price: 2499,
        stock: "in-stock"
    }
};

// GET PRODUCT ID
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

// GET ADMIN PRODUCTS
const adminProducts =
    JSON.parse(localStorage.getItem("akhedProducts")) || [];

// FIND PRODUCT
const product =
    adminProducts.find(item => String(item.id) === productId) ||
    defaultProducts[productId];

// HTML ELEMENTS
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productImage = document.getElementById("productImage");
const addCartButton = document.getElementById("addCart");

// CHECK PRODUCT
if (!product) {
    productName.textContent = "PRODUCT NOT FOUND";
    productPrice.textContent = "";
    addCartButton.disabled = true;
    addCartButton.textContent = "UNAVAILABLE";
} else {

    // PRODUCT NAME AND PRICE
    productName.textContent = product.name;

    productPrice.textContent =
        "₹" + Number(product.price).toLocaleString("en-IN");

    // PRODUCT IMAGE
    productImage.innerHTML = "";

    if (product.image) {
        const image = document.createElement("img");

        image.src = product.image;
        image.alt = product.name;

        image.style.width = "100%";
        image.style.height = "100%";
        image.style.objectFit = "cover";

        productImage.appendChild(image);
    } else {
        productImage.textContent = "AKHED";
    }

    // STOCK STATUS
    if (product.stock === "out-of-stock") {

        addCartButton.disabled = true;
        addCartButton.textContent = "OUT OF STOCK";

    } else {

        addCartButton.disabled = false;
        addCartButton.textContent = "ADD TO CART";
    }

    // SIZE SELECTION
    let selectedSize = "";

    document.querySelectorAll(".size-btn").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".size-btn").forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");
            selectedSize = button.textContent;

        });

    });

    // ADD TO CART
    addCartButton.addEventListener("click", () => {

        if (product.stock === "out-of-stock") {
            alert("Sorry! This product is out of stock.");
            return;
        }

        if (!selectedSize) {
            alert("Please select a size!");
            return;
        }

        let cart =
            JSON.parse(localStorage.getItem("akhedCart")) || [];

        cart.push({
            id: product.id,
            name: product.name,
            price: Number(product.price),
            image: product.image || "",
            size: selectedSize,
            quantity: 1
        });

        localStorage.setItem("akhedCart", JSON.stringify(cart));

        alert("Product added to cart!");

    });

}