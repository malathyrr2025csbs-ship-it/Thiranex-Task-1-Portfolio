// SHOPNEST - MAIN JAVASCRIPT

const API_URL = "https://fakestoreapi.com/products";

// HTML Elements
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const sortFilter = document.getElementById("sort-filter");
const statusMessage = document.getElementById("status-message");

const cartItems = document.getElementById("cart-items");
const wishlistItems = document.getElementById("wishlist-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");

// Application State
let products = [];
let cart = JSON.parse(localStorage.getItem("shopnest-cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shopnest-wishlist")) || [];

// Save data
function saveData() {
    localStorage.setItem("shopnest-cart", JSON.stringify(cart));
    localStorage.setItem("shopnest-wishlist", JSON.stringify(wishlist));
}

// Load products from API
async function loadProducts() {
    statusMessage.textContent = "Loading products...";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load products.");
        }

        products = await response.json();

        displayCategories();
        displayProducts(products);

        statusMessage.textContent =
            `${products.length} products available`;

        renderCart();
        renderWishlist();

    } catch (error) {
        statusMessage.textContent =
            "Unable to load products. Please check your internet connection.";

        productList.innerHTML = "";
        console.error(error);
    }
}

// Display product categories
function displayCategories() {
    const categories = [
        ...new Set(products.map(product => product.category))
    ];

    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}

// Display products
function displayProducts(productArray) {
    productList.innerHTML = "";

    if (productArray.length === 0) {
        productList.innerHTML =
            '<p class="empty-message">No products found.</p>';
        return;
    }

    productArray.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.title}"
                 loading="lazy">

            <h3>${product.title}</h3>

            <p class="price">$${product.price.toFixed(2)}</p>

            <button class="add-cart" data-action="cart"
                    data-id="${product.id}">
                Add to Cart
            </button>

            <button class="wishlist-button" data-action="wishlist"
                    data-id="${product.id}">
                ♥ Wishlist
            </button>
        `;

        productList.appendChild(card);
    });
}

// Search, category filter and price sorting
function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedSort = sortFilter.value;

    let filtered = products.filter(product => {
        const matchesSearch =
            product.title.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (selectedSort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (selectedSort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
    statusMessage.textContent =
        `${filtered.length} products found`;
}

// Add product to cart
function addToCart(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveData();
    renderCart();
}

// Remove product from cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    saveData();
    renderCart();
}

// Display cart
function renderCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-message">Your cart is empty.</p>';
    }

    let total = 0;
    let count = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <strong>${item.title}</strong>
                <p>Quantity: ${item.quantity}</p>
                <p>$${(item.price * item.quantity).toFixed(2)}</p>
            </div>

            <button class="wishlist-button"
                    data-action="remove-cart"
                    data-id="${item.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = count;
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Add product to wishlist
function addToWishlist(id) {
    const product = products.find(item => item.id === id);

    if (!product) return;

    const alreadyAdded = wishlist.some(item => item.id === id);

    if (!alreadyAdded) {
        wishlist.push(product);
    }

    saveData();
    renderWishlist();
}

// Remove product from wishlist
function removeFromWishlist(id) {
    wishlist = wishlist.filter(item => item.id !== id);

    saveData();
    renderWishlist();
}

// Display wishlist
function renderWishlist() {
    wishlistItems.innerHTML = "";

    if (wishlist.length === 0) {
        wishlistItems.innerHTML =
            '<p class="empty-message">Your wishlist is empty.</p>';
    }

    wishlist.forEach(item => {
        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <strong>${item.title}</strong>

            <button class="wishlist-button"
                    data-action="remove-wishlist"
                    data-id="${item.id}">
                Remove
            </button>
        `;

        wishlistItems.appendChild(div);
    });
}

// Handle product button clicks
productList.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "cart") {
        addToCart(id);
    }

    if (action === "wishlist") {
        addToWishlist(id);
    }
});

// Handle cart and wishlist removal
document.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const id = Number(button.dataset.id);
    const action = button.dataset.action;

    if (action === "remove-cart") {
        removeFromCart(id);
    }

    if (action === "remove-wishlist") {
        removeFromWishlist(id);
    }
});

// Search and filter events
searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sortFilter.addEventListener("change", filterProducts);

// Start application
renderCart();
renderWishlist();
loadProducts();
// CLIENT-SIDE ROUTING

function handleRoute() {
    const route = window.location.hash.slice(2) || "home";

    const validRoutes = ["home", "products", "cart", "wishlist"];

    const currentRoute = validRoutes.includes(route)
        ? route
        : "home";

    // Show only the selected section
    document.querySelectorAll("main > section").forEach(section => {
        section.hidden = section.id !== currentRoute;
    });

    // Highlight the active navigation link
    document.querySelectorAll("nav a").forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#/${currentRoute}`
        );
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Listen for navigation changes
window.addEventListener("hashchange", handleRoute);

// Open the home page by default
if (!window.location.hash) {
    window.location.hash = "#/home";
} else {
    handleRoute();
}
