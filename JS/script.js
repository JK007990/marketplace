const shops = {
    fashion: {
        name: "Fashion Store",
        description: "Trendy Fashion Collection",
        products: [
            {
                name: "Classic T-Shirt",
                price: "$15",
                image: "https://placehold.co/400x300"
            },
            {
                name: "Fashion Shoes",
                price: "$30",
                image: "https://placehold.co/400x300"
            }
        ]
    },

    tech: {
        name: "Tech Store",
        description: "Latest Electronic Products",
        products: [
            {
                name: "Headphones",
                price: "$25",
                image: "https://placehold.co/400x300"
            },
            {
                name: "Smart Watch",
                price: "$45",
                image: "https://placehold.co/400x300"
            }
        ]
    }
};


// Open Shop
function openShop(shopId) {

    const shop = shops[shopId];

    if (!shop) return;

    document.querySelector(".shops").style.display = "none";

    document.getElementById("shop-details").style.display = "block";

    document.getElementById("shop-title").textContent = shop.name;

    document.getElementById("shop-description").textContent = shop.description;

    const productContainer = document.getElementById("shop-products");

    productContainer.innerHTML = "";

    shop.products.forEach(product => {

        productContainer.innerHTML += `
            <div class="shop-product-card">

                <img src="${product.image}" alt="${product.name}">

                <h3>${product.name}</h3>

                <p>${product.price}</p>

            </div>
        `;

    });

    window.scrollTo(0, 0);
}


// Back to Shops
function backToShops() {

    document.getElementById("shop-details").style.display = "none";

    document.querySelector(".shops").style.display = "block";

    window.scrollTo(0, 0);
}
