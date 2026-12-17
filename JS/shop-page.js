
/* =========================================
   MARKET PLACE — SHOP PAGE
========================================= */

const shopGrid = document.getElementById("shop-grid");
const shopCards = [...document.querySelectorAll(".shop-card")];

const searchInput = document.getElementById("shop-search");
const searchPanel = document.getElementById("search-panel");
const searchToggle = document.getElementById("search-toggle");
const searchClose = document.getElementById("search-close");

const categoryButtons = document.querySelectorAll(".filter-btn");
const sortSelect = document.getElementById("shop-sort");

const shopCount = document.getElementById("shop-count");
const emptyState = document.getElementById("empty-state");

const preview = document.getElementById("shop-preview");
const previewTitle = document.getElementById("preview-title");
const previewDescription = document.getElementById("preview-description");
const previewCategory = document.getElementById("preview-category");
const previewArt = document.getElementById("preview-art");
const previewArtLabel = document.getElementById("preview-art-label");

const previewClose = document.getElementById("preview-close");
const resetButton = document.getElementById("reset-filters");

let selectedCategory = "all";

/* SEARCH PANEL */

searchToggle.addEventListener("click", () => {
    searchPanel.classList.toggle("show");

    if (searchPanel.classList.contains("show")) {
        searchInput.focus();
    }
});

searchClose.addEventListener("click", () => {
    searchPanel.classList.remove("show");
});

/* FILTER + SEARCH + SORT */

function updateShops() {
    const keyword = searchInput.value.trim().toLowerCase();

    let visibleCards = shopCards.filter(card => {
        const name = card.dataset.name.toLowerCase();
        const category = card.dataset.category.toLowerCase();
        const description = card.dataset.description.toLowerCase();

        const matchesSearch =
            name.includes(keyword) ||
            category.includes(keyword) ||
            description.includes(keyword);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    const sortValue = sortSelect.value;

    if (sortValue === "az") {
        visibleCards.sort((a, b) =>
            a.dataset.name.localeCompare(b.dataset.name)
        );
    } else if (sortValue === "za") {
        visibleCards.sort((a, b) =>
            b.dataset.name.localeCompare(a.dataset.name)
        );
    }

    shopCards.forEach(card => {
        card.hidden = true;
    });

    visibleCards.forEach(card => {
        card.hidden = false;
        shopGrid.appendChild(card);
    });

    shopCount.textContent = String(visibleCards.length).padStart(2, "0");

    emptyState.hidden = visibleCards.length !== 0;
    shopGrid.hidden = visibleCards.length === 0;
}

searchInput.addEventListener("input", updateShops);

sortSelect.addEventListener("change", updateShops);

/* CATEGORY FILTER */

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        updateShops();
    });
});

/* VIEW SHOP */

document.querySelectorAll(".view-shop-btn").forEach(button => {
    button.addEventListener("click", () => {
        const shopType = button.dataset.shop;

        const shop = shopCards.find(card =>
            card.dataset.category === shopType
        );

        if (!shop) return;

        const name = shop.dataset.name;
        const description = shop.dataset.description;

        previewTitle.textContent = name;
        previewDescription.textContent = description;
        previewCategory.textContent = shopType.toUpperCase();
        previewArtLabel.textContent =
            shopType === "fashion" ? "FASHION" : "TECH";

        previewArt.classList.toggle(
            "tech-mode",
            shopType === "technology"
        );

        preview.hidden = false;

        preview.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

/* CLOSE PREVIEW */

previewClose.addEventListener("click", () => {
    preview.hidden = true;
});

/* RESET FILTERS */

resetButton.addEventListener("click", () => {
    searchInput.value = "";
    selectedCategory = "all";
    sortSelect.value = "default";

    categoryButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "all"
        );
    });

    updateShops();
});

/* ESCAPE KEY */

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        searchPanel.classList.remove("show");
        preview.hidden = true;
    }
});

/* INITIALIZE */

updateShops();
