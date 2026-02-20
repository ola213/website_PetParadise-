
var url = window.location.search;
var urlParams = new URLSearchParams(url);
var productId = urlParams.get('id');

var productDetailsReq = new XMLHttpRequest();
productDetailsReq.open('GET', '../data.json');
productDetailsReq.send();

productDetailsReq.onreadystatechange = function () {
    if (productDetailsReq.status == 200 && productDetailsReq.readyState == 4) {
        var data = JSON.parse(productDetailsReq.responseText);

        var product = null;
        for (var i = 0; i < data.products.length; i++) {
            if (data.products[i].id == productId) {
                product = data.products[i];
                break;
            }
        }

        if (product) {
            currentProduct = product;
            displayProductDetails(currentProduct);
            // Removed productToCart(currentProduct);
        } else {
            document.body.innerHTML = '<h1 class="text-3xl text-center mt-24 font-bold text-stone-800">Product not found!</h1>';
        }
    }
}

function displayProductDetails(product) {
    var breadcrumbTitle = document.getElementById('breadcrumbTitle');
    if (breadcrumbTitle) breadcrumbTitle.textContent = product.title;
    displayGallery(product);
    displayInfo(product);
}

function displayGallery(product) {
    var galleryContainer = document.getElementById('productGallery');
    if (!galleryContainer) return;

    var productImages = [];

    if (product.thumbnail && product.thumbnail !== "...") {
        productImages.push(product.thumbnail);
    }

    // Add hover images
    if (product.images && product.images.length > 0) {
        for (var i = 0; i < product.images.length; i++) {
            if (product.images[i] !== "...") {
                productImages.push(product.images[i]);
            }
        }
    }

    // If no images available, use placeholder
    if (productImages.length === 0) {
        productImages.push('https://via.placeholder.com/500x500/8B4513/FFFFFF?text=No+Image'); // Brown placeholder
    }

    var galleryHTML = '<div class="product-details__main-image w-full h-96 bg-cover bg-center rounded-lg shadow-lg mb-4" id="mainImage" style="background-image: url(' + productImages[0] + ')"></div>';
    galleryHTML += '<div class="product-details__thumbnails grid grid-cols-4 gap-4" id="thumbnailContainer">';

    for (var i = 0; i < productImages.length; i++) {
        galleryHTML += '<img src="' + productImages[i] + '" alt="Product image ' + (i + 1) + '" class="product-details__thumbnail w-full h-24 object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity border-2 border-transparent hover:border-amber-600">';
    }

    galleryHTML += '</div>';
    galleryContainer.innerHTML = galleryHTML;

    var thumbnails = document.querySelectorAll('.product-details__thumbnail');
    var mainImage = document.getElementById('mainImage');
    var originalImage = productImages[0];

    for (var i = 0; i < thumbnails.length; i++) {
        thumbnails[i].addEventListener('click', function (e) {
            mainImage.style.backgroundImage = 'url(' + e.target.src + ')';
            originalImage = e.target.src;
        });

        thumbnails[i].addEventListener('mouseover', function (e) {
            mainImage.style.backgroundImage = 'url(' + e.target.src + ')';
        });

        thumbnails[i].addEventListener('mouseout', function () {
            mainImage.style.backgroundImage = 'url(' + originalImage + ')';
        });
    }
}

function displayInfo(product) {
    var infoContainer = document.getElementById('productInfo');
    if (!infoContainer) return;

    var stars = '';
    var fullStars = Math.round(product.rating);
    for (var i = 0; i < 5; i++) {
        stars += i < fullStars ? '<i class="fa-solid fa-star text-yellow-500"></i>' : '<i class="fa-regular fa-star text-gray-300"></i>';
    }

    var priceHTML = '<span class="text-3xl font-bold text-amber-800 dark:text-amber-500"><i class="fa-solid fa-dollar-sign text-xl align-top"></i>' + product.price + '</span>';
    if (product.discountPercentage > 0) {
        var originalPrice = (product.price / (1 - product.discountPercentage / 100)).toFixed(2);
        priceHTML += ' <span class="text-lg text-gray-400 line-through ml-2">$' + originalPrice + '</span>';
    }

    var availabilityText = '';
    var availabilityColorClass = '';
    if (product.stock === 0) {
        availabilityText = 'Out of Stock';
        availabilityColorClass = 'text-red-600';
    } else if (product.stock < 10) {
        availabilityText = 'Low Stock - Only ' + product.stock + ' left';
        availabilityColorClass = 'text-amber-600';
    } else {
        availabilityText = 'In Stock';
        availabilityColorClass = 'text-green-600';
    }

    var reviewCount = product.reviews ? product.reviews.length : 0;

    var infoHTML = `
        <div class="text-sm uppercase tracking-wide text-gray-500 mb-1">${product.category}</div>
        <h1 class="text-4xl font-bold text-stone-900 dark:text-stone-100 mb-4">${product.title}</h1>
        
        <div class="flex items-center mb-6">
            <span class="mr-2">${stars}</span>
            <span class="text-gray-500 text-sm">(${reviewCount} reviews)</span>
        </div>

        <div class="mb-6">${priceHTML}</div>

        <p class="text-stone-600 dark:text-stone-300 mb-8 leading-relaxed">${product.description}</p>

        <!-- Options removed/simplified as cart logic is gone, keeping display only if needed but likely not needed for display only mode -->
        
        <div class="border-t border-b border-gray-200 py-6 mb-6">
             <div class="flex items-center justify-between text-sm text-stone-600">
                <span class="font-bold mr-2">Availability:</span>
                <span class="${availabilityColorClass} font-semibold">${availabilityText}</span>
            </div>
             <div class="flex items-center justify-between text-sm text-stone-600 mt-2">
                <span class="font-bold mr-2">SKU:</span>
                <span>${product.sku}</span>
            </div>
             <div class="flex items-center justify-between text-sm text-stone-600 mt-2">
                <span class="font-bold mr-2">Shipping:</span>
                <span>${product.shippingInformation || 'Standard shipping'}</span>
            </div>
        </div>

        <div class="flex gap-4">
            <!-- Add to Cart Removed -->
            <button class="flex-1 bg-stone-200 text-stone-800 py-3 rounded-lg font-semibold hover:bg-stone-300 transition-colors pointer-events-none opacity-50">
                Cart Disabled
            </button>
            <button class="w-12 h-12 flex items-center justify-center bg-stone-100 text-stone-800 rounded-lg hover:bg-red-50 hover:text-red-500 transition-colors border border-stone-200">
                <i class="fa-regular fa-heart text-xl"></i>
            </button>
        </div>

        <div class="mt-12">
            <h3 class="text-2xl font-bold text-stone-800 dark:text-stone-100 mb-6">Customer Reviews</h3>
            <div id="reviewsList" class="space-y-6"></div>
        </div>
    `;

    infoContainer.innerHTML = infoHTML;
    displayReviews(product.reviews);
}

// ----------------------------------------------------------------------

var currentProduct = null;

// productToCart function removed

// -----------------------------------------------------------------------

function displayReviews(reviews) {
    var reviewsList = document.getElementById('reviewsList');

    if (!reviews || reviews.length === 0) {
        reviewsList.innerHTML = '<p class="text-gray-400 italic">No reviews yet.</p>';
        return;
    }

    var reviewsHTML = '';
    for (var i = 0; i < reviews.length; i++) {
        var review = reviews[i];

        var stars = '';
        for (var j = 0; j < 5; j++) {
            stars += j < review.rating ? '<i class="fa-solid fa-star text-yellow-500 text-xs"></i>' : '<i class="fa-regular fa-star text-gray-300 text-xs"></i>';
        }

        reviewsHTML += `
            <div class="bg-stone-50 dark:bg-stone-800 p-4 rounded-lg">
                <div class="flex justify-between items-center mb-2">
                    <span class="font-bold text-stone-900 dark:text-stone-100">${review.reviewerName}</span>
                    <span class="">${stars}</span>
                </div>
                <p class="text-stone-600 dark:text-stone-300 text-sm">${review.comment}</p>
            </div>
        `;
    }
    reviewsList.innerHTML = reviewsHTML;
}