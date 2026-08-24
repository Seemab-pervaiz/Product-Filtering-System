"use strict";

// Store all products
let products = [];

// Get HTML elements
const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");


// Load JSON File
async function loadProducts() {

    const response = await fetch("products.json");

    products = await response.json();

    loadCategories();

    updateProducts();
}


// Load Categories into Dropdown
function loadCategories() {

    let categories = [];

    products.forEach(function(product) {

        if (!categories.includes(product.category)) {

            categories.push(product.category);

        }

    });

    categories.forEach(function(category) {

        categoryFilter.innerHTML +=
        `<option value="${category}">
            ${category}
        </option>`;

    });

}


// Display Products
function displayProducts(productList) {

    productContainer.innerHTML = "";

    if(productList.length === 0){

        emptyState.classList.remove("hidden");

        resultsCount.textContent = "Showing 0 Products";

        return;

    }

    emptyState.classList.add("hidden");

    resultsCount.textContent =
    `Showing ${productList.length} Products`;

    productList.forEach(function(product){

        productContainer.innerHTML += `

        <article class="product-card">

            <div class="product-image">

                <img src="${product.image}" alt="${product.name}">

            </div>

            <div class="product-info">

                <span class="category">
                    ${product.category}
                </span>

                <h3 class="product-title">
                    ${product.name}
                </h3>

                <div class="product-bottom">

                    <span class="price">
                        Rs. ${product.price}
                    </span>

                    <button class="view-btn">
                        View
                    </button>

                </div>

            </div>

        </article>

        `;

    });

}


// Search + Filter + Sort
function updateProducts(){

    let filtered = products;

    // Search
    let search = searchInput.value.toLowerCase();

    filtered = filtered.filter(function(product){

        return product.name
        .toLowerCase()
        .includes(search);

    });

    // Category

    if(categoryFilter.value !== "all"){

        filtered = filtered.filter(function(product){

            return product.category === categoryFilter.value;

        });

    }

    // Sorting

    if(sortFilter.value === "low-high"){

        filtered.sort(function(a,b){

            return a.price - b.price;

        });

    }

    if(sortFilter.value === "high-low"){

        filtered.sort(function(a,b){

            return b.price - a.price;

        });

    }

    displayProducts(filtered);

}


// Events

searchInput.addEventListener("input", updateProducts);

categoryFilter.addEventListener("change", updateProducts);

sortFilter.addEventListener("change", updateProducts);


// Start Program

loadProducts();