

var allProducts = [];

var request = new XMLHttpRequest();
request.open("GET", "../data.json");
request.send();

request.onreadystatechange = function () {
    if (request.readyState === 4 && request.status === 200) {
        var data = JSON.parse(request.responseText);
        allProducts = data.products;

        displayProducts(allProducts);
        setupCategoryFilters();
    }
};

function displayProducts(productList) {
    var productsGrid = document.querySelector(".products-grid");
    if (!productsGrid) return;
    productsGrid.innerHTML = "";
    productsGrid.className = "products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6";

    for (var i = 0; i < productList.length; i++) {
        var product = productList[i];
        var productImage = product.thumbnail;
        var label = "";

        if (product.stock < 10) {
            label = '<div class="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">Out Stock</div>';
        } else if (product.discountPercentage > 15) {
            label = '<div class="absolute top-2 right-2 bg-amber-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">Sale</div>';
        } else if (i < 5) {
            label = '<div class="absolute top-2 right-2 bg-green-600 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">New</div>';
        }

        // Updated HTML with Tailwind classes for Animal/Brown Theme
        productsGrid.innerHTML += `
            <div class="product bg-white dark:bg-stone-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 group" data-id="${product.id}">
                <div class="product__image relative h-64 bg-cover bg-center" style="background-image: url('${productImage}');">
                    ${label}
                    <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                        <a class="product__action-link bg-white text-stone-800 p-2 rounded-full hover:bg-stone-200 transition-colors" href="product-details.html?id=${product.id}">
                            <i class="fa-solid fa-info w-5 h-5 flex items-center justify-center"></i>
                        </a>
                        <a class="product__action-link bg-white text-stone-800 p-2 rounded-full hover:bg-stone-200 transition-colors" href="favorite.html">
                            <i class="fa-regular fa-heart w-5 h-5 flex items-center justify-center"></i>
                        </a>
                    </div>
                </div>
                <div class="product__info p-4">
                    <h5 class="product__title text-lg font-bold text-stone-900 dark:text-stone-100 mb-1 truncate">
                        <a class="hover:text-amber-700 transition-colors" href="product-details.html?id=${product.id}">${product.title}</a>
                    </h5>
                    <div class="product__price text-xl text-amber-800 dark:text-amber-500 font-bold mb-3">$${product.price}</div>
                    <a href="product-details.html?id=${product.id}" class="block w-full text-center bg-stone-700 hover:bg-stone-800 text-white font-medium py-2 px-4 rounded transition-colors">
                        View Details
                    </a>
                </div>
            </div>
        `;
    }

    // Remove setupProductClick cart logic call, only info/heart logic if needed
    setupProductClick();
}

function setupCategoryFilters() {
    var filterButtons = document.querySelectorAll(".filter__item");

    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].onclick = function () {
            for (var j = 0; j < filterButtons.length; j++) {
                // Tailwind based active/inactive states
                filterButtons[j].classList.remove("bg-stone-800", "text-white");
                filterButtons[j].classList.add("bg-stone-200", "text-stone-800");
            }

            this.classList.remove("bg-stone-200", "text-stone-800");
            this.classList.add("bg-stone-800", "text-white");

            var category = this.getAttribute("data-category");

            if (category === "all") {
                displayProducts(allProducts);
            } else {
                var filteredProducts = [];
                for (var k = 0; k < allProducts.length; k++) {
                    if (allProducts[k].category === category) {
                        filteredProducts.push(allProducts[k]);
                    }
                }
                displayProducts(filteredProducts);
            }
        };
    }
}

function setupProductClick() {
    // Info icon
    // (Cart logic removed)
    // Heart logic can remain or be removed if favorites are not implemented fully either, but request was only to remove Cart.

    var infoIcons = document.querySelectorAll("a[href^='product-details.html']");
    // Usually these are <a> tags so they work natively, but if JS prevented default before:
    // The HTML generated above uses standard hrefs, so we might not even need this listener if we don't preventDefault.
    // But existing code might have relied on it. The generated HTML above has direct hrefs.
}