
const products = [
    {
        name: "VÉRANE Essential Hoodie",
        price: 120,
        image: "https://placehold.co/600x700/e8e8e8/222222?text=VERANE+HOODIE"
    },
    {
        name: "VÉRANE Signature Tracksuit",
        price: 145,
        image: "https://placehold.co/600x700/e8e8e8/222222?text=VERANE+TRACKSUIT"
    },
    {
        name: "VÉRANE Designer Shirt",
        price: 85,
        image: "https://placehold.co/600x700/e8e8e8/222222?text=VERANE+SHIRT",
        },
  {
    name: "VÉRANE Joggers",
    price: 85,
    image: "https://placehold.co/600x700/e8e8e8/222222?text=VERANE+JOGGERS"
  }
    }
];

let cart = [];

function displayProducts() {
    const container = document.getElementById("products");

    container.innerHTML = products.map((product, index) => `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>£${product.price.toFixed(2)}</p>
            <button onclick="addToCart(${index})">
                ADD TO BAG
            </button>
        </div>
    `).join("");
}

function addToCart(index) {
    cart.push(products[index]);
    updateCart();

    alert(products[index].name + " added to your bag!");
}

function updateCart() {
    document.getElementById("cart-count").textContent = cart.length;
}

function showCart() {
    if (cart.length === 0) {
        alert("Your shopping bag is empty.");
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const items = cart.map(item =>
        item.name + " - £" + item.price.toFixed(2)
    ).join("\n");

    alert(
        "YOUR VÉRANE BAG\n\n" +
        items +
        "\n\nTOTAL: £" + total.toFixed(2)
    );
}

displayProducts();
