// Products Data (same as in products.js)
const products = [
    // Makanan
    {
        id: 1,
        name: 'Nasi Goreng',
        category: 'makanan',
        price: 15000,
        image: 'assets/nasi goreng.jpg',
        assets: [
            'assets/nasi goreng.jpg',
        ],
        description: 'Nasi goreng spesial dengan bumbu rahasia, dilengkapi telur mata sapi dan kerupuk.',
        featured: true
    },
    {
        id: 2,
        name: 'Mie Ayam',
        category: 'makanan',
        price: 12000,
        image: 'assets/mie ayam.jpeg',
        assets: [
            'assets/mie ayam.jpeg',
        ],
        description: 'Mie ayam dengan topping ayam cincang, sawi, dan pangsit renyah.',
        featured: true
    },
    {
        id: 3,
        name: 'Sate Ayam',
        category: 'makanan',
        price: 20000,
        image: 'assets/sate ayam.jpg',
        assets: [
            'assets/sate ayam.jpg',
        ],
        description: '10 tusuk sate ayam dengan bumbu kacang khas dan lontong.',
        featured: false
    },
    {
        id: 4,
        name: 'Gado-Gado',
        category: 'makanan',
        price: 10000,
        image: 'assets/gado gado.jpg',
        assets: [
            'assets/gado gado.jpg',
        ],
        description: 'Sayuran segar dengan bumbu kacang dan kerupuk, menu sehat bergizi.',
        featured: false
    },
    {
        id: 5,
        name: 'Bakso Urat',
        category: 'makanan',
        price: 13000,
        image: 'assets/bakso.jpeg',
        assets: [
            'assets/bakso.jpeg',
        ],
        description: 'Bakso urat spesial dengan mie dan sayuran, kuah kaldu yang gurih.',
        featured: true
    },
    {
        id: 6,
        name: 'Ayam Bakar',
        category: 'makanan',
        price: 25000,
        image: 'assets/ayam bakar.jpg',
        assets: [
            'assets/ayam bakar.jpg',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Ayam+Bakar+1',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Ayam+Bakar+2'
        ],
        description: 'Ayam bakar dengan bumbu kecap manis, dilengkapi sambal dan lalapan.',
        featured: false
    },
    
    // Minuman
    {
        id: 7,
        name: 'Es Teh Manis',
        category: 'minuman',
        price: 5000,
        image: 'assets/es teh.jpg',
        assets: [
            'assets/images/products/es-teh-manis.jpg',
        ],
        description: 'Teh manis dingin yang segar, cocok untuk menemani makan Anda.',
        featured: true
    },
    {
        id: 8,
        name: 'Es Jeruk',
        category: 'minuman',
        price: 6000,
        image: 'assets/jus jeruk.jpg',
        assets: [
            'assets/jus jeruk.jpg',
        ],
        description: 'Perasan jeruk segar dengan es, kaya vitamin C.',
        featured: false
    },
    {
        id: 9,
        name: 'Jus Alpukat',
        category: 'minuman',
        price: 12000,
        image: 'assets/Jus-Alpukat.jpg',
        assets: [
            'assets/Jus-Alpukat.jpg',
        ],
        description: 'Jus alpukat creamy dengan susu dan madu, menyehatkan.',
        featured: true
    },
    {
        id: 10,
        name: 'Kopi Hitam',
        category: 'minuman',
        price: 8000,
        image: 'assets/kopi hitam.jpg',
        assets: [
            'assets/kopi hitam.jpg',
        ],
        description: 'Kopi hitam pilihan, diseduh langsung saat pesan.',
        featured: false
    },
    {
        id: 11,
        name: 'Air Mineral',
        category: 'minuman',
        price: 3000,
        image: 'assets/air mineral.jpg',
        assets: [
            'assets/air mineral.jpg',
        ],
        description: 'Air mineral murni 600ml, menyegarkan.',
        featured: false
    },
    {
        id: 12,
        name: 'Es Campur',
        category: 'minuman',
        price: 10000,
        image: 'assets/images/products/es-campur.jpg',
        assets: [
            'assets/es-campur.jpg',
        ],
        description: 'Campuran buah segar, cincau, dan santan kelapa.',
        featured: true
    }
];

// Shopping Cart Management
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Update cart badge
function updateCartBadge() {
    const badges = document.querySelectorAll('.badge.rounded-pill.bg-danger');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
}

// Add to cart
function addToCart(productId, quantity = 1) {
    console.log('Adding to cart - Product ID:', productId, 'Quantity:', quantity);
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.log('Product not found with ID:', productId);
        return;
    }
    
    console.log('Product found:', product);
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
        console.log('Updated existing item quantity to:', existingItem.quantity);
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
        console.log('Added new item to cart');
    }
    
    saveCart();
    showToast('Produk berhasil ditambahkan ke keranjang!');
    
    console.log('Cart after adding:', cart);
}

// Show toast notification
function showToast(message) {
    // Create toast element if it doesn't exist
    let toastEl = document.getElementById('cartToast');
    if (!toastEl) {
        const toastHtml = `
            <div class="position-fixed bottom-0 end-0 p-3" style="z-index: 11">
                <div id="cartToast" class="toast" role="alert" aria-live="assertive" aria-atomic="true">
                    <div class="toast-header">
                        <i class="bi bi-check-circle-fill text-success me-2"></i>
                        <strong class="me-auto">Berhasil!</strong>
                        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                    </div>
                    <div class="toast-body">
                        ${message}
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', toastHtml);
        toastEl = document.getElementById('cartToast');
    }
    
    // Update toast message
    const toastBody = toastEl.querySelector('.toast-body');
    toastBody.textContent = message;
    
    // Show toast
    const toast = new bootstrap.Toast(toastEl);
    toast.show();
}

// Product Detail Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('Product detail page loaded');
    
    // Get product ID from URL parameter (declared outside try block for scope access)
    const urlParams = new URLSearchParams(window.location.search);
    let productId = parseInt(urlParams.get('id'));
    
    try {
        console.log('Product ID from URL:', productId);
        
        if (!productId || isNaN(productId)) {
            console.log('No product ID found, redirecting to products page');
            // If no product ID, redirect to products page
            window.location.href = 'products.html';
            return;
        }
        
        // Find product data
        const product = products.find(p => p.id === productId);
        console.log('Found product:', product);
        
        if (!product) {
            console.log('Product not found, redirecting to products page');
            // Product not found
            window.location.href = 'products.html';
            return;
        }
        
        // Update page with product data
        console.log('About to call updateProductDetail with product:', product);
        updateProductDetail(product);
        console.log('Called updateProductDetail, now calling loadRelatedProducts');
        loadRelatedProducts(product);
        
        // Update cart badge on page load
        updateCartBadge();
        
        console.log('All functions called successfully');
        
    } catch (error) {
        console.error('Error in product detail initialization:', error);
        alert('Terjadi kesalahan saat memuat detail produk. Silakan coba lagi.');
        return;
    }
    
    // Quantity controls
    const quantityInput = document.getElementById('quantity');
    const decreaseBtn = document.getElementById('decreaseQty');
    const increaseBtn = document.getElementById('increaseQty');
    
    decreaseBtn?.addEventListener('click', function() {
        const currentQty = parseInt(quantityInput.value) || 1;
        if (currentQty > 1) {
            quantityInput.value = currentQty - 1;
        }
    });
    
    increaseBtn?.addEventListener('click', function() {
        const currentQty = parseInt(quantityInput.value) || 1;
        if (currentQty < 99) {
            quantityInput.value = currentQty + 1;
        }
    });
    
    // Add to cart button
    const addToCartBtn = document.getElementById('addToCart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Add to cart button clicked');
            console.log('Current productId:', productId);
            
            // Get current productId from URL again to ensure it's valid
            const currentProductId = parseInt(new URLSearchParams(window.location.search).get('id'));
            if (!currentProductId || isNaN(currentProductId)) {
                console.error('Invalid product ID');
                alert('Terjadi kesalahan. Silakan refresh halaman.');
                return;
            }
            
            const quantity = parseInt(quantityInput?.value) || 1;
            console.log('Adding to cart - Product ID:', currentProductId, 'Quantity:', quantity);
            
            // Check if addToCart function exists
            if (typeof addToCart === 'function') {
                addToCart(currentProductId, quantity);
                
                // Show success toast
                const toastEl = document.getElementById('cartToast');
                if (toastEl) {
                    const toast = new bootstrap.Toast(toastEl);
                    toast.show();
                }
            } else {
                console.error('addToCart function is not defined');
                alert('Terjadi kesalahan. Fungsi keranjang belum tersedia.');
            }
        });
    } else {
        console.error('Add to cart button not found');
    }
    
    // Add to wishlist button
    const wishlistBtn = document.getElementById('addToWishlist');
    let isWishlisted = false;
    
    wishlistBtn?.addEventListener('click', function() {
        isWishlisted = !isWishlisted;
        
        if (isWishlisted) {
            this.classList.remove('btn-outline-danger');
            this.classList.add('btn-danger');
            showToast('Produk ditambahkan ke wishlist!');
        } else {
            this.classList.remove('btn-danger');
            this.classList.add('btn-outline-danger');
            showToast('Produk dihapus dari wishlist!');
        }
    });
    
    // Make functions globally accessible
    window.addToCart = addToCart;
    window.updateCartBadge = updateCartBadge;
    window.openImageModal = openImageModal;
});

// Update product detail page with product data
function updateProductDetail(product) {
    try {
        console.log('=== STARTING UPDATE PRODUCT DETAIL ===');
        console.log('Updating product detail with:', product);
        console.log('Product name:', product.name);
        console.log('Product description:', product.description);
        console.log('Product price:', product.price);
        
        // Update breadcrumb
        const breadcrumb = document.getElementById('productNameBreadcrumb');
        if (breadcrumb) {
            breadcrumb.textContent = product.name;
            console.log('Updated breadcrumb to:', product.name);
        } else {
            console.log('Breadcrumb element NOT found!');
        }
        
        // Update product image
        const productImage = document.getElementById('productImage');
        if (productImage) {
            productImage.src = `${product.image}?v=${Date.now()}`;
            productImage.alt = product.name;
            console.log('Updated product image to:', product.image);
        } else {
            console.log('Product image element NOT found!');
        }
        
        // Render product assets gallery
        renderProductAssets(product);
        
        // Update product category
        const productCategory = document.getElementById('productCategory');
        if (productCategory) {
            productCategory.textContent = product.category === 'makanan' ? 'Makanan' : 'Minuman';
            productCategory.className = `badge bg-${product.category === 'makanan' ? 'success' : 'primary'}`;
            console.log('Updated product category to:', product.category);
        } else {
            console.log('Product category element NOT found!');
        }
        
        // Update product title
        const productTitle = document.getElementById('productTitle');
        if (productTitle) {
            productTitle.textContent = product.name;
            console.log('Updated product title to:', product.name);
        } else {
            console.log('Product title element NOT found!');
        }
        
        // Update product price
        const productPrice = document.getElementById('productPrice');
        if (productPrice) {
            productPrice.textContent = formatCurrency(product.price);
            console.log('Updated product price to:', formatCurrency(product.price));
        } else {
            console.log('Product price element NOT found!');
        }
        
        // Update product description
        const productDescription = document.getElementById('productDescription');
        console.log('Product description element found:', productDescription);
        console.log('Product description from data:', product.description);
        
        if (productDescription) {
            productDescription.textContent = product.description;
            console.log('Updated product description to:', product.description);
            console.log('Product description element after update:', productDescription.textContent);
        } else {
            console.log('Product description element NOT found!');
        }
        
        // Update page title
        document.title = `${product.name} - Warung Online`;
        console.log('Updated page title to:', document.title);
        console.log('=== FINISHED UPDATE PRODUCT DETAIL ===');
    } catch (error) {
        console.error('Error in updateProductDetail:', error);
        alert('Terjadi kesalahan saat update detail produk.');
    }
}

// Render product assets gallery
function renderProductAssets(product) {
    const galleryContainer = document.getElementById('productAssetsGallery');
    if (!galleryContainer) return;
    
    // Check if product has assets
    if (!product.assets || product.assets.length === 0) {
        galleryContainer.innerHTML = '';
        return;
    }
    
    // Filter out the main image from assets to avoid duplication
    const additionalAssets = product.assets.filter(asset => asset !== product.image);
    
    if (additionalAssets.length === 0) {
        galleryContainer.innerHTML = '';
        return;
    }
    
    // Render assets gallery
    galleryContainer.innerHTML = additionalAssets.map((asset, index) => `
        <div class="col-4 col-md-3">
            <div class="card border-0 shadow-sm" style="cursor: pointer;" onclick="openImageModal('${asset}')">
                <img src="${asset}" class="card-img-top" alt="${product.name} - Asset ${index + 1}" 
                     style="height: 100px; object-fit: cover;">
            </div>
        </div>
    `).join('');
}

// Open image modal
function openImageModal(imageSrc) {
    const modal = new bootstrap.Modal(document.getElementById('imageModal'));
    const modalImage = document.getElementById('modalImage');
    if (modalImage) {
        modalImage.src = imageSrc;
    }
    modal.show();
}

// Load related products
function loadRelatedProducts(currentProduct) {
    const container = document.getElementById('relatedProducts');
    if (!container) return;
    
    // Get products from same category, excluding current product
    const relatedProducts = products
        .filter(p => p.category === currentProduct.category && p.id !== currentProduct.id)
        .slice(0, 4);
    
    container.innerHTML = relatedProducts.map(product => `
        <div class="col-md-6 col-lg-3">
            <div class="card h-100 related-product">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body">
                    <span class="badge bg-${product.category === 'makanan' ? 'success' : 'primary'} mb-2">
                        ${product.category === 'makanan' ? 'Makanan' : 'Minuman'}
                    </span>
                    <h6 class="card-title">${product.name}</h6>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="product-price">${formatCurrency(product.price)}</span>
                        <div>
                            <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm me-1">
                                <i class="bi bi-eye"></i>
                            </a>
                            <button class="btn btn-success btn-sm" onclick="addToCart(${product.id})">
                                <i class="bi bi-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Make functions globally accessible
window.openImageModal = openImageModal;
