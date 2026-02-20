document.querySelector(".theme").onclick = function () {
    document.body.classList.toggle('dark');

    if (this.classList.contains('fa-moon')) {
        this.classList.remove('fa-moon');
        this.classList.add('fa-sun');
    } else {
        this.classList.remove('fa-sun');
        this.classList.add('fa-moon');
    }
}

var allProducts = [];
var products = new XMLHttpRequest();
products.open("get", "../data.json");
products.send();
products.onreadystatechange = function () {
    if (products.status == 200 && products.readyState == 4) {
        var data = JSON.parse(products.responseText);
        allProducts = data.products;

        displayProducts(allProducts);
        setupCategoryFilters();
    }
};

function displayProducts(productList) {
    var productsGrid = document.querySelector(".products-grid");
    productsGrid.innerHTML = "";
    // Ensure grid layout with Tailwind
    productsGrid.className = "products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8";

    var maxProducts = 10;
    var limit = Math.min(maxProducts, productList.length);

    for (var i = 0; i < limit; i++) {
        var product = productList[i];
        var productImage = product.thumbnail;
        var label = "";

        if (product.stock < 10) {
            label = '<div class="absolute top-4 right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Out Of Stock</div>';
        } else if (product.discountPercentage > 15) {
            label = '<div class="absolute top-4 right-4 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Sale</div>';
        } else if (i < 5) {
            label = '<div class="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">New</div>';
        }

        productsGrid.innerHTML += `
            <div class="product group bg-white dark:bg-stone-800 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2" data-id="${product.id}">
                <div class="product__image relative h-64 bg-cover bg-center" style="background-image: url('${productImage}');">
                    ${label}
                    <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <ul class="flex gap-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <li>
                                <a class="product__action-link bg-white text-stone-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="product-details.html?id=${product.id}">
                                    <i class="fa-solid fa-info"></i>
                                </a>
                            </li>
                            <li>
                                <a class="product__action-link bg-white text-stone-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors" href="favorite.html">
                                    <i class="fa-regular fa-heart"></i>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div class="product__info p-6">
                    <div class="text-sm text-stone-500 mb-2 uppercase tracking-wider">${product.category}</div>
                    <h5 class="product__title text-xl font-bold mb-2 text-stone-800 dark:text-stone-100">
                        <a class="hover:text-primary transition-colors" href="product-details.html?id=${product.id}">${product.title}</a>
                    </h5>
                    <div class="product__price text-2xl font-bold text-primary mb-4">$${product.price}</div>
                    <a href="product-details.html?id=${product.id}" class="block w-full text-center bg-stone-100 dark:bg-stone-700 text-stone-800 dark:text-stone-200 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-colors">
                        View Details
                    </a>
                </div>
            </div>
        `;
    }
    setupProductClick();
}


function setupCategoryFilters() {
    var filterButtons = document.querySelectorAll(".filter__item");

    for (var i = 0; i < filterButtons.length; i++) {
        filterButtons[i].onclick = function () {
            for (var j = 0; j < filterButtons.length; j++) {
                // Adjust class logic if needed for Tailwind, or keep custom class if you handle it in utility file (which is gone, so need tailwind classes)
                // Assuming .filter__item and .filter__item--active will be replaced in HTML, so I'll just toggle classes here assuming they exist or I update them.
                // Better: Update HTML first? No, I am refactoring JS now.
                // I will assume the HTML will have 'filter__item' class and I will use tailwind classes for active state.
                filterButtons[j].classList.remove("text-white", "bg-primary");
                filterButtons[j].classList.add("text-stone-600", "bg-transparent"); // Default state
            }

            this.classList.remove("text-stone-600", "bg-transparent");
            this.classList.add("text-white", "bg-primary"); // Active state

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
    // Info icon - go to product details
    var infoIcons = document.querySelectorAll(".product__actions li:first-child .product__action-link");
    for (var i = 0; i < infoIcons.length; i++) {
        infoIcons[i].onclick = function (e) {

            e.preventDefault();

            var productItem = this.closest(".product");
            var productId = productItem.getAttribute('data-id');
            window.location.href = "product-details.html?id=" + productId;
        };
    }

    // Heart icon - add to wishlist
    var heartIcons = document.querySelectorAll(".product__actions li:nth-child(2) .product__action-link");
    for (var i = 0; i < heartIcons.length; i++) {
        heartIcons[i].onclick = function (e) {
            e.preventDefault();
            // Wishlist functionality or just redirect
            console.log("Add to wishlist clicked");
        };
    }
}

// Hero section image switching
let hero_img = document.querySelector('.hero-section__img');
let background_color = document.querySelector('.hero-section');

function switchImage(image) {
    if (hero_img) hero_img.src = image;
}

function switchColor(color) {
    if (background_color) background_color.style.background = color;
}


// Slider functionality
var arr = [
    'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?auto=format&fit=crop&q=80&w=600'
];

var sliderTrack = document.getElementById('slider-track');
var i = 0;
var time;

if (sliderTrack) {
    // Populate slider with images
    arr.forEach(function (src) {
        var img = document.createElement('img');
        img.src = src;
        img.className = "h-48 w-auto mx-4 rounded-lg object-cover shadow-md hover:scale-105 transition-transform duration-300"; // Tailwind classes for slider images
        sliderTrack.appendChild(img);
    });
    // Duplicate for infinite scroll effect (simple)
    arr.forEach(function (src) {
        var img = document.createElement('img');
        img.src = src;
        img.className = "h-48 w-auto mx-4 rounded-lg object-cover shadow-md hover:scale-105 transition-transform duration-300";
        sliderTrack.appendChild(img);
    });
}


// Slider button events (Update selectors if HTML changes, but logic remains mostly same if buttons exist)
// Assuming buttons will have same classes or I will update them.
var sliderButtons = document.querySelectorAll('.slider__btn');
if (sliderButtons.length >= 4 && sliderTrack) {
    // Next button
    sliderButtons[3].onclick = function () {
        i++;
        if (i > arr.length - 1) {
            i = 0;
        }
        sliderTrack.style.transform = 'translateX(-' + (i * 210) + 'px)';
    }

    // Prev button
    sliderButtons[0].onclick = function () {
        i--;
        if (i < 0) {
            i = arr.length - 1;
        }
        sliderTrack.style.transform = 'translateX(-' + (i * 210) + 'px)';
    }

    // Start button
    sliderButtons[1].onclick = function () {
        if (!time) {
            time = setInterval(function () {
                i++;
                if (i > arr.length - 1) {
                    i = 0;
                }
                sliderTrack.style.transform = 'translateX(-' + (i * 210) + 'px)';
            }, 2000);
        }
    }

    // Stop button
    sliderButtons[2].onclick = function () {
        clearInterval(time);
        time = null;
    }
}
