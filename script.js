const nameInput = document.getElementById("name");
const messageInput = document.getElementById("message");
const response = document.getElementById("response");
const form = document.getElementById("contactForm");

nameInput.addEventListener("input", updateMessage);
messageInput.addEventListener("input", updateMessage);

function updateMessage() {
    if (nameInput.value || messageInput.value) {
        response.textContent =
            "Typing preview: " +
            nameInput.value +
            " says, \"" +
            messageInput.value +
            "\"";
    } else {
        response.textContent = "";
    }
}

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    response.textContent =
        "Thank you, " +
        nameInput.value +
        "! Your message has been received.";


    nameInput.value = "";
    messageInput.value = "";
});
/* ================= CART PAGE ================= */
const cartItems = document.getElementById("cartItems");
const totalDisplay = document.getElementById("total");

const cart = JSON.parse(localStorage.getItem("cart")) || [];

let total = 0;

cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₱${item.price}`;
    cartItems.appendChild(li);
    total += item.price;
});

totalDisplay.textContent = "Total Amount: ₱" + total;

/* ================= PAYMENT PAGE ================= */
const form = document.getElementById("checkoutForm");

form.addEventListener("submit", async e => {
    e.preventDefault();
    await processPayment();
    localStorage.removeItem("cart");
    window.location.href = "confirmation.html";
});

function processPayment() {
    return new Promise(resolve => {
        setTimeout(resolve, 1500);
    });
}


/* ================= PRODUCTS PAGE ================= */
const products = [
    {
        name: "Body Suit",
        price: 799,
        image: "firstimage.jpg"
    },
    {
        name: "Top Wear",
        price: 499,
        image: "secondimage.jpg"
    },
    {
        name: "Bottom Wear",
        price: 699,
        image: "thirdimage.jpg "
    }
];

const productList = document.getElementById("productList");

products.forEach(product => {
    const productCard = document.createElement("div");
    productCard.classList.add("product");

    productCard.innerHTML = `
        <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <h3>${product.name}</h3>
        <p>₱${product.price}</p>
        <button>Add to Cart</button>
    `;

    productList.appendChild(productCard);
});

