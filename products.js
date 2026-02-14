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
        image: "thirdimage.jpg"
    }
];

const productList = document.getElementById("productList");

products.forEach(product => {
    const card = document.createElement("div");
    card.className = "product";

    card.innerHTML = `
        <div class="product-img">
            <img src="${product.image}" alt="${product.name}">
        </div>
        <h3>${product.name}</h3>
        <p>₱${product.price}</p>
        <button>Add to Cart</button>
    `;

    const button = card.querySelector("button");
    button.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    window.location.href = "cart.html";
});

    productList.appendChild(card);
});

