
/* =========================================
   MARKET PLACE — PRODUCTS
   Buyer View + Shop Social Links
========================================= */

const products = [
    {
        id: 1,
        name: "Premium Sneakers",
        price: 45000,
        category: "fashion",
        shop: "Fashion House",
        description: "Premium casual sneakers with a comfortable design.",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 2,
        name: "Wireless Headphones",
        price: 65000,
        category: "technology",
        shop: "Tech Store",
        description: "Modern wireless headphones with a clean design.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 3,
        name: "Classic Watch",
        price: 85000,
        category: "fashion",
        shop: "Fashion House",
        description: "A simple and elegant everyday wristwatch.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 4,
        name: "Modern Camera",
        price: 250000,
        category: "technology",
        shop: "Tech Store",
        description: "A compact camera for photography lovers.",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 5,
        name: "Beauty Collection",
        price: 35000,
        category: "beauty",
        shop: "Beauty World",
        description: "Everyday beauty essentials.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 6,
        name: "Modern Chair",
        price: 120000,
        category: "home",
        shop: "Home Living",
        description: "Modern furniture for a comfortable living space.",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 7,
        name: "Smart Watch",
        price: 95000,
        category: "technology",
        shop: "Tech Store",
        description: "Smart watch with a modern minimalist appearance.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    },

    {
        id: 8,
        name: "Fashion Bag",
        price: 55000,
        category: "fashion",
        shop: "Fashion House",
        description: "Stylish everyday bag with a premium look.",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",

        shopLinks: {
            facebook: "",
            telegram: "",
            tiktok: ""
        }
    }
];


// ELEMENTS

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const sortFilter = document.getElementById("sortFilter");
const categoryList = document.getElementById("categoryList");
const productCount = document.getElementById("productCount");
const emptyState = document.getElementById("emptyState");
const clearSearch = document.getElementById("clearSearch");

const productModal = document.getElementById("productModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");

let selectedCategory = "all";


// HELPERS

function safeText(value = "") {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function safeLink(value = "") {
    try {
        const url = new URL(value);

        if (url.protocol !== "https:" && url.protocol !== "http:") {
            return "";
        }

        return url.href;
    } catch {
        return "";
    }
}

function formatPrice(price) {
    return Number(price).toLocaleString("en-US") + " MMK";
}


// SOCIAL ICONS

function getSocialLinks(links = {}) {

    const platforms = [
        {
            key: "facebook",
            name: "Facebook Page",
            icon: `<svg viewBox="0 0 24 24">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1v-2c0-.9.3-1.5 1.6-1.5h1.7V3.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V13h2.8v8z"/>
            </svg>`
        },
        {
            key: "telegram",
            name: "Telegram",
            icon: `<svg viewBox="0 0 24 24">
                <path d="M21.7 3.3 18.4 20c-.2 1.2-.9 1.5-1.9.9l-5.3-3.9-2.6 2.5c-.3.3-.5.5-1 .5l.4-5.4 9.9-8.9c.4-.4-.1-.6-.6-.2L5 13.2l-5.2-1.6c-1.1-.3-1.1-1.1.2-1.6L20.4 2c.9-.3 1.7.2 1.3 1.3z"/>
            </svg>`
        },
        {
            key: "tiktok",
            name: "TikTok",
            icon: `<svg viewBox="0 0 24 24">
                <path d="M19.6 7.1a6.5 6.5 0 0 1-4-1.3v8.1a6.1 6.1 0 1 1-6.1-6.1c.4 0 .8 0 1.2.1v3.4a2.8 2.8 0 1 0 1.9 2.6V2h3.4c.2 2 1.7 3.6 3.6 3.9z"/>
            </svg>`
        }
    ];

    return platforms.map(platform => {

        const href = safeLink(links[platform.key]);

        return `
            <a
                class="social-link ${href ? "" : "disabled"}"
                ${href ? `href="${safeText(href)}" target="_blank" rel="noopener noreferrer"` : 'aria-disabled="true"'}
                title="${platform.name}"
                ${!href ? 'tabindex="-1"' : ""}
            >
                ${platform.icon}
                <span>${platform.name}</span>
            </a>
        `;

    }).join("");
}


// RENDER PRODUCTS

function renderProducts() {

    const search = searchInput.value.trim().toLowerCase();

    let filtered = products.filter(product => {

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.shop.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        return matchesCategory && matchesSearch;
    });

    const sort = sortFilter.value;

    if (sort === "newest") {
        filtered.sort((a, b) => b.id - a.id);
    } else if (sort === "oldest") {
        filtered.sort((a, b) => a.id - b.id);
    } else if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    productsGrid.innerHTML = "";

    productCount.textContent = filtered.length + " Products";

    emptyState.style.display = filtered.length ? "none" : "block";

    filtered.forEach(product => {

        const card = document.createElement("article");
        card.className = "product-card";
        card.dataset.id = product.id;

        const image = document.createElement("div");
        image.className = "product-image";

        const img = document.createElement("img");
        img.src = product.image;
        img.alt = product.name;
        img.loading = "lazy";

        img.onerror = () => {
            img.style.display = "none";
        };

        image.appendChild(img);

        const info = document.createElement("div");
        info.className = "product-info";

        info.innerHTML = `
            <span class="product-category">
                ${safeText(product.category)}
            </span>

            <h3>${safeText(product.name)}</h3>

            <div class="product-price">
                ${formatPrice(product.price)}
            </div>

            <div class="product-shop">
                <span class="shop-dot"></span>
                Shop: ${safeText(product.shop)}
            </div>
        `;

        card.append(image, info);
        productsGrid.appendChild(card);
    });
}


// PRODUCT DETAILS

productsGrid.addEventListener("click", event => {

    const card = event.target.closest(".product-card");
    if (!card) return;

    const product = products.find(
        item => item.id === Number(card.dataset.id)
    );

    if (!product) return;

    modalBody.innerHTML = `
        <img
            class="modal-image"
            src="${safeText(product.image)}"
            alt="${safeText(product.name)}"
        >

        <div class="modal-details">

            <span class="product-category">
                ${safeText(product.category)}
            </span>

            <h2>${safeText(product.name)}</h2>

            <div class="product-price">
                ${formatPrice(product.price)}
            </div>

            <p>${safeText(product.description)}</p>

            <div class="modal-shop">
                <span class="shop-dot"></span>
                <div>
                    <small>AVAILABLE AT</small>
                    <strong>${safeText(product.shop)}</strong>
                </div>
            </div>

            <div class="shop-social-section">
                <h3>Visit Our Shop</h3>
                <p>Follow or contact this shop on social media.</p>

                <div class="social-links">
                    ${getSocialLinks(product.shopLinks)}
                </div>
            </div>

        </div>
    `;

    productModal.classList.add("show");
});


// CATEGORY

categoryList.addEventListener("click", event => {

    const button = event.target.closest(".category-btn");
    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    selectedCategory = button.dataset.category;

    renderProducts();
});


// SEARCH

searchInput.addEventListener("input", renderProducts);

clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    renderProducts();
});

sortFilter.addEventListener("change", renderProducts);


// CLOSE MODAL

modalClose.addEventListener("click", () => {
    productModal.classList.remove("show");
});

productModal.addEventListener("click", event => {
    if (event.target === productModal) {
        productModal.classList.remove("show");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        productModal.classList.remove("show");
    }
});


// INITIALIZE

renderProducts();
