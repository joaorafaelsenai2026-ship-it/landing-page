const products = [
    {
        id: 1,
        name: "Camiseta Essential",
        category: "Roupas",
        price: 89.90,
        material: "Algodão premium",
        color: "Off-white",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 2,
        name: "Calça Wide Leg",
        category: "Roupas",
        price: 189.90,
        material: "Sarja",
        color: "Azul Escuro",
        image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=700"
    },
    {
        id: 3,
        name: "Bolsa Everyday",
        category: "Bolsas",
        price: 219.90,
        material: "Material sintético",
        color: "Vermelho",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700"
    },
    {
        id: 4,
        name: "Óculos Minimal",
        category: "Acessórios",
        price: 129.90,
        material: "Acetato",
        color: "Dourado",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=700"
    },
    {
        id: 5,
        name: "Camiseta Oversized",
        category: "Roupas",
        price: 119.90,
        material: "Algodão pesado",
        color: "Preto",
        image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700"
    },
    {
        id: 6,
        name: "Calça Jeans Reta",
        category: "Roupas",
        price: 199.90,
        material: "Jeans",
        color: "Azul",
        image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
    },
    {
        id: 7,
        name: "Jaqueta Minimal",
        category: "Roupas",
        price: 279.90,
        material: "Couro",
        color: "Preto",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"
    },
    {
        id: 8,
        name: "Moletom Essential",
        category: "Roupas",
        price: 229.90,
        material: "Moletom",
        color: "Cinza",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 9,
        name: "Vestido Minimal",
        category: "Roupas",
        price: 169.90,
        material: "Pano",
        color: "Azul-bebê",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700"
    },
    {
        id: 10,
        name: "Camisa Linen",
        category: "Roupas",
        price: 159.90,
        material: "Linho",
        color: "Azul Turquesa",
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700"
    },
    {
        id: 11,
        name: "Bolsa Shoulder",
        category: "Bolsas",
        price: 189.90,
        material: "Material sintético",
        color: "Marrom",
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=700"
    },
    {
        id: 12,
        name: "Boné Essential",
        category: "Acessórios",
        price: 79.90,
        material: "Algodão",
        color: "Branco",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=700"
    },
    {
        id: 13,
        name: "Regata Basic",
        category: "Roupas",
        price: 69.90,
        material: "Algodão",
        color: "Preto",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=700"
    },
    {
        id: 14,
        name: "Blazer Classic",
        category: "Roupas",
        price: 299.90,
        material: "Alfaiataria",
        color: "Chocolate",
        image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700"
    },
    {
        id: 15,
        name: "Shorts Casual",
        category: "Roupas",
        price: 99.90,
        material: "Sarja",
        color: "Cor de Jeans",
        image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=700"
    },
    {
        id: 16,
        name: "Saia Midi",
        category: "Roupas",
        price: 149.90,
        material: "Tecido leve",
        color: "Preto",
        image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700"
    },
    {
        id: 17,
        name: "Bolsa Tote",
        category: "Bolsas",
        price: 199.90,
        material: "Lona",
        color: "Cru",
        image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=700"
    },
    {
        id: 18,
        name: "Cinto Minimal",
        category: "Acessórios",
        price: 89.90,
        material: "Couro",
        color: "Marrom",
        image: "https://img.lojasrenner.com.br/item/843690898/original/4.jpg"
    },
    {
        id: 19,
        name: "Colar Essential",
        category: "Acessórios",
        price: 59.90,
        material: "Metal",
        color: "Dourado",
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=700"
    },
    {
        id: 20,
        name: "Tênis Nikel",
        category: "Acessórios",
        price: 249.90,
        material: "Material sintético",
        color: "Vermelho",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    }
];

const shippingLimit = 299;

let currentCategory = "Todos";
let searchTerm = "";
let currentSort = "default";

const cart = new Map([
    [1, 1],
    [3, 1],
    [5, 1],
    [4, 1]
]);

const favorites = new Set();

const productList = document.getElementById("product-list");
const featuredProducts = document.getElementById("featured-products");
const productCount = document.getElementById("product-count");

const cartDrawer = document.getElementById("cart-drawer");
const drawerOverlay = document.getElementById("drawer-overlay");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const drawerCount = document.getElementById("drawer-count");
const cartTotal = document.getElementById("cart-total");

const emptyCart = document.getElementById("empty-cart");
const cartFooter = document.getElementById("cart-footer");

const shippingMessage = document.getElementById("shipping-message");
const shippingProgress = document.getElementById("shipping-progress");

const loginModal = document.getElementById("login-modal");

function formatPrice(price) {
    return price.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

/* PRODUTOS */

function createProductCard(product) {
    const isFavorite = favorites.has(product.id);

    return `
        <article class="product-card">
            <div class="product-image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                >

                <button
                    class="favorite-button ${isFavorite ? "active" : ""}"
                    data-favorite="${product.id}"
                    aria-label="Adicionar aos favoritos"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>
            </div>

            <div class="product-details">
                <h3 class="product-name">${product.name}</h3>

                <p class="product-description">
                    ${product.material} · ${product.color}
                </p>

                <p class="product-price">${formatPrice(product.price)}</p>

                <button class="add-button" data-add="${product.id}">
                    ADICIONAR À SACOLA
                </button>
            </div>
        </article>
    `;
}

function renderFeaturedProducts() {
    featuredProducts.innerHTML = products
        .slice(0, 4)
        .map(createProductCard)
        .join("");
}

function renderProducts() {
    let filteredProducts = [...products];

    if (currentCategory !== "Todos") {
        filteredProducts = filteredProducts.filter(product =>
            product.category === currentCategory
        );
    }

    if (searchTerm) {
        filteredProducts = filteredProducts.filter(product => {
            const searchable = `
                ${product.name}
                ${product.category}
                ${product.material}
                ${product.color}
            `.toLowerCase();

            return searchable.includes(searchTerm);
        });
    }

    if (currentSort === "lower") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (currentSort === "higher") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (currentSort === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name, "pt-BR")
        );
    }

    productCount.textContent = `${filteredProducts.length} produtos`;

    if (filteredProducts.length === 0) {
        productList.innerHTML = `
            <p class="no-products">Nenhum produto encontrado.</p>
        `;
        return;
    }

    productList.innerHTML = filteredProducts
        .map(createProductCard)
        .join("");
}

/* FILTROS */

document.querySelectorAll(".filter-button").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-button").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");
        currentCategory = button.dataset.category;

        renderProducts();
    });
});

/* ORDENAÇÃO */

document.getElementById("sort-products").addEventListener("change", event => {
    currentSort = event.target.value;
    renderProducts();
});

/* BUSCA */

const searchArea = document.getElementById("search-area");
const searchInput = document.getElementById("search-input");

document.getElementById("search-button").addEventListener("click", () => {
    searchArea.classList.toggle("open");

    if (searchArea.classList.contains("open")) {
        searchInput.focus();
    }
});

document.getElementById("close-search").addEventListener("click", () => {
    searchArea.classList.remove("open");
    searchInput.value = "";
    searchTerm = "";
    renderProducts();
});

searchInput.addEventListener("input", event => {
    searchTerm = event.target.value.toLowerCase().trim();
    currentCategory = "Todos";

    document.querySelectorAll(".filter-button").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "Todos"
        );
    });

    renderProducts();
});

/* FAVORITOS E ADICIONAR À SACOLA */

document.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");
    const addButton = event.target.closest("[data-add]");

    if (favoriteButton) {
        const id = Number(favoriteButton.dataset.favorite);

        if (favorites.has(id)) {
            favorites.delete(id);
        } else {
            favorites.add(id);
        }

        renderProducts();
        renderFeaturedProducts();
    }

    if (addButton) {
        const id = Number(addButton.dataset.add);
        addToCart(id);
        openCart();
    }
});

/* SACOLA */

function addToCart(id) {
    const currentQuantity = cart.get(id) || 0;
    cart.set(id, currentQuantity + 1);
    renderCart();
}

function changeQuantity(id, change) {
    const currentQuantity = cart.get(id) || 0;
    const newQuantity = currentQuantity + change;

    if (newQuantity <= 0) {
        cart.delete(id);
    } else {
        cart.set(id, newQuantity);
    }

    renderCart();
}

function removeFromCart(id) {
    cart.delete(id);
    renderCart();
}

function getCartTotal() {
    let total = 0;

    cart.forEach((quantity, id) => {
        const product = products.find(item => item.id === id);

        if (product) {
            total += product.price * quantity;
        }
    });

    return total;
}

function getCartQuantity() {
    let quantity = 0;

    cart.forEach(amount => {
        quantity += amount;
    });

    return quantity;
}

function renderCart() {
    const totalQuantity = getCartQuantity();
    const totalPrice = getCartTotal();

    cartCount.textContent = totalQuantity;
    drawerCount.textContent = `(${totalQuantity})`;
    cartTotal.textContent = formatPrice(totalPrice);

    if (cart.size === 0) {
        cartItems.innerHTML = "";
        emptyCart.classList.add("visible");
        cartFooter.classList.add("hidden");
    } else {
        emptyCart.classList.remove("visible");
        cartFooter.classList.remove("hidden");

        cartItems.innerHTML = [...cart.entries()].map(([id, quantity]) => {
            const product = products.find(item => item.id === id);

            if (!product) return "";

            return `
                <div class="cart-item">
                    <img src="${product.image}" alt="${product.name}">

                    <div class="cart-item-info">
                        <h3 class="cart-item-name">${product.name}</h3>

                        <p class="cart-item-description">
                            ${product.color} · ${product.material}
                        </p>

                        <p class="cart-item-price">
                            ${formatPrice(product.price)}
                        </p>

                        <div class="quantity-control">
                            <button data-decrease="${id}" aria-label="Diminuir quantidade">−</button>
                            <span>${quantity}</span>
                            <button data-increase="${id}" aria-label="Aumentar quantidade">+</button>
                        </div>

                        <button class="remove-item" data-remove="${id}">
                            Remover
                        </button>
                    </div>
                </div>
            `;
        }).join("");
    }

    const progress = Math.min((totalPrice / shippingLimit) * 100, 100);
    shippingProgress.style.width = `${progress}%`;

    if (totalPrice >= shippingLimit) {
        shippingMessage.textContent = "Você ganhou frete grátis!";
    } else if (totalPrice > 0) {
        const remaining = shippingLimit - totalPrice;

        shippingMessage.textContent =
            `Faltam ${formatPrice(remaining)} para ganhar frete grátis.`;
    } else {
        shippingMessage.textContent =
            "Adicione produtos para ganhar frete grátis acima de R$299.";
    }

    document.getElementById("checkout-message").textContent = "";
}

document.addEventListener("click", event => {
    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    const remove = event.target.closest("[data-remove]");

    if (increase) {
        changeQuantity(Number(increase.dataset.increase), 1);
    }

    if (decrease) {
        changeQuantity(Number(decrease.dataset.decrease), -1);
    }

    if (remove) {
        removeFromCart(Number(remove.dataset.remove));
    }
});

/* ABRIR E FECHAR SACOLA */

function openCart() {
    cartDrawer.classList.add("open");
    drawerOverlay.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartDrawer.classList.remove("open");
    drawerOverlay.classList.remove("open");
    document.body.style.overflow = "";
}

document.getElementById("open-cart").addEventListener("click", openCart);
document.getElementById("close-cart").addEventListener("click", closeCart);
drawerOverlay.addEventListener("click", closeCart);

document.getElementById("continue-shopping").addEventListener("click", () => {
    closeCart();

    document.getElementById("colecao").scrollIntoView({
        behavior: "smooth"
    });
});

document.getElementById("continue-shopping-footer").addEventListener("click", closeCart);

/* FINALIZAR COMPRA */

document.getElementById("checkout-button").addEventListener("click", () => {
    const message = document.getElementById("checkout-message");

    if (cart.size === 0) {
        message.textContent = "Sua sacola está vazia.";
        return;
    }

    message.textContent =
        "Compra demonstrativa. Integre um sistema de pagamento para finalizar pedidos reais.";
});

/* LOGIN */

document.getElementById("login-button").addEventListener("click", () => {
    loginModal.classList.add("open");
});

document.getElementById("close-login").addEventListener("click", () => {
    loginModal.classList.remove("open");
});

loginModal.addEventListener("click", event => {
    if (event.target === loginModal) {
        loginModal.classList.remove("open");
    }
});

document.getElementById("login-form").addEventListener("submit", event => {
    event.preventDefault();

    document.getElementById("login-message").textContent =
        "Demonstração: o sistema de login ainda não está conectado.";
});

/* TECLA ESC */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
        loginModal.classList.remove("open");
        searchArea.classList.remove("open");
    }
});

/* INICIALIZAÇÃO */

renderFeaturedProducts();
renderProducts();
renderCart();
