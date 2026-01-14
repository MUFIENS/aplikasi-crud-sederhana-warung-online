// Products Data and Functionality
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
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Nasi+Goreng+1',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Nasi+Goreng+2'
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
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Mie+Ayam+1',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Mie+Ayam+2'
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
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Sate+Ayam+1',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Sate+Ayam+2'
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
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Gado-Gado+1',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Gado-Gado+2'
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
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Bakso+Urat+1',
            'https://via.placeholder.com/600x400/FF6B35/FFFFFF?text=Bakso+Urat+2'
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
            'assets/es teh.jpg',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Es+Teh+Manis+1',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Es+Teh+Manis+2'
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
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Es+Jeruk+1',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Es+Jeruk+2'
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
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Jus+Alpukat+1',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Jus+Alpukat+2'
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
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Kopi+Hitam+1',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Kopi+Hitam+2'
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
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Air+Mineral+1',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Air+Mineral+2'
        ],
        description: 'Air mineral murni 600ml, menyegarkan.',
        featured: false
    },
    {
        id: 12,
        name: 'Es Campur',
        category: 'minuman',
        price: 10000,
        image: 'assets/es campur.jpeg',
        assets: [
            'assets/es campur.jpeg',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Es+Campur+1',
            'https://via.placeholder.com/600x400/F7931E/FFFFFF?text=Es+Campur+2'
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
        // Make badge visible if there are items
        if (totalItems > 0) {
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'inline-block';
        }
    });
}

// Add to cart
function addToCart(productId, quantity = 1) {
    console.log('addToCart called with productId:', productId, 'quantity:', quantity);
    
    const product = products.find(p => p.id === productId);
    if (!product) {
        console.error('Product not found with ID:', productId);
        return;
    }
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }
    
    saveCart();
    showToast('Produk berhasil ditambahkan ke keranjang!');
    console.log('Cart updated:', cart);
}

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

// Update quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCart();
        }
    }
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
    
    // Debug: Log cart data
    console.log('Cart after adding:', cart);
    console.log('Cart total items:', cart.reduce((sum, item) => sum + item.quantity, 0));
}

// Render products on home page
function renderFeaturedProducts() {
    const container = document.getElementById('featuredProducts');
    if (!container) return;
    
    const featuredProducts = products.filter(p => p.featured).slice(0, 4);
    
    container.innerHTML = featuredProducts.map(product => `
        <div class="col-md-6 col-lg-3">
            <div class="card h-100 product-card">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body">
                    <span class="badge bg-${product.category === 'makanan' ? 'success' : 'primary'} mb-2">
                        ${product.category === 'makanan' ? 'Makanan' : 'Minuman'}
                    </span>
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small">${product.description.substring(0, 50)}...</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="product-price">${formatCurrency(product.price)}</span>
                        <div>
                            <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm me-1">
                                <i class="bi bi-eye"></i>
                            </a>
                            <button class="btn btn-success btn-sm add-to-cart-btn" data-product-id="${product.id}">
                                <i class="bi bi-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Render products on products page
function renderProducts(filteredProducts = products) {
    const container = document.getElementById('productsGrid');
    const productCount = document.getElementById('productCount');
    
    if (!container) return;
    
    if (productCount) {
        productCount.textContent = filteredProducts.length;
    }
    
    container.innerHTML = filteredProducts.map(product => `
        <div class="col-md-6 col-lg-4">
            <div class="card h-100 product-card">
                <img src="${product.image}" class="card-img-top product-image" alt="${product.name}">
                <div class="card-body">
                    <span class="badge bg-${product.category === 'makanan' ? 'success' : 'primary'} mb-2">
                        ${product.category === 'makanan' ? 'Makanan' : 'Minuman'}
                    </span>
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text text-muted small">${product.description.substring(0, 80)}...</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <span class="product-price">${formatCurrency(product.price)}</span>
                        <div>
                            <a href="product-detail.html?id=${product.id}" class="btn btn-outline-primary btn-sm me-1">
                                <i class="bi bi-eye"></i>
                            </a>
                            <button class="btn btn-success btn-sm add-to-cart-btn" data-product-id="${product.id}">
                                <i class="bi bi-cart-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Search products
let currentSearchQuery = '';

function searchProducts(searchQuery) {
    const query = searchQuery.trim();
    currentSearchQuery = query ? query.toLowerCase() : '';
    
    // If not on products page, redirect to products page with search query
    if (!document.getElementById('productsGrid')) {
        if (currentSearchQuery) {
            window.location.href = `products.html?search=${encodeURIComponent(currentSearchQuery)}`;
        } else {
            window.location.href = 'products.html';
        }
        return;
    }
    
    // If on products page, apply search filter
    filterProducts();
}

// Filter products
function filterProducts() {
    // Ensure products array exists
    if (!products || products.length === 0) {
        console.error('Products array is empty or undefined');
        renderProducts([]);
        return;
    }
    
    const categoryRadio = document.querySelector('input[name="category"]:checked');
    const priceRadio = document.querySelector('input[name="price"]:checked');
    const category = categoryRadio?.value || 'all';
    const priceRange = priceRadio?.value || 'all';
    
    let filtered = products.filter(() => true); // Create a copy of products array
    
    // Filter by search query
    const searchQuery = (currentSearchQuery || '').trim();
    if (searchQuery !== '') {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.description.toLowerCase().includes(searchQuery)
        );
    }
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    // Filter by price
    if (priceRange !== 'all') {
        switch(priceRange) {
            case 'low':
                filtered = filtered.filter(p => p.price < 10000);
                break;
            case 'medium':
                filtered = filtered.filter(p => p.price >= 10000 && p.price <= 20000);
                break;
            case 'high':
                filtered = filtered.filter(p => p.price > 20000);
                break;
        }
    }
    
    renderProducts(filtered);
}

// Sort products
function sortProducts() {
    const sortValue = document.getElementById('sortSelect')?.value;
    if (!sortValue || sortValue === 'default') {
        // If default, just apply filters without sorting
        filterProducts();
        return;
    }
    
    // Get filtered products first
    const categoryRadio = document.querySelector('input[name="category"]:checked');
    const priceRadio = document.querySelector('input[name="price"]:checked');
    const category = categoryRadio?.value || 'all';
    const priceRange = priceRadio?.value || 'all';
    
    let filtered = products.filter(() => true); // Create a copy of products array
    
    // Filter by search query
    const searchQuery = (currentSearchQuery || '').trim();
    if (searchQuery !== '') {
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchQuery) ||
            p.description.toLowerCase().includes(searchQuery)
        );
    }
    
    // Filter by category
    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }
    
    // Filter by price
    if (priceRange !== 'all') {
        switch(priceRange) {
            case 'low':
                filtered = filtered.filter(p => p.price < 10000);
                break;
            case 'medium':
                filtered = filtered.filter(p => p.price >= 10000 && p.price <= 20000);
                break;
            case 'high':
                filtered = filtered.filter(p => p.price > 20000);
                break;
        }
    }
    
    // Apply sorting
    let sorted = [...filtered];
    switch(sortValue) {
        case 'name-asc':
            sorted.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'name-desc':
            sorted.sort((a, b) => b.name.localeCompare(a.name));
            break;
        case 'price-asc':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            sorted.sort((a, b) => b.price - a.price);
            break;
    }
    
    renderProducts(sorted);
}

// Initialize products page
document.addEventListener('DOMContentLoaded', function() {
    // Update cart badge on all pages
    updateCartBadge();
    
    // Home page - render featured products
    if (document.getElementById('featuredProducts')) {
        renderFeaturedProducts();
    }
    
    // Products page functionality
    if (document.getElementById('productsGrid')) {
        // Check URL parameters for search query
        const urlParams = new URLSearchParams(window.location.search);
        const searchParam = urlParams.get('search');
        if (searchParam && searchParam.trim() !== '') {
            currentSearchQuery = searchParam.trim().toLowerCase();
            // Set search input value if exists
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.value = searchParam;
            }
        } else {
            // Reset search query if no search parameter
            currentSearchQuery = '';
        }
        
        // Check URL parameters for category filter
        const categoryParam = urlParams.get('category');
        if (categoryParam) {
            const categoryRadio = document.getElementById(`${categoryParam}Category`);
            if (categoryRadio) {
                categoryRadio.checked = true;
            }
        }
        
        // Initial render with filters
        filterProducts();
        
        // Filter event listeners
        document.querySelectorAll('input[name="category"]').forEach(radio => {
            radio.addEventListener('change', filterProducts);
        });
        
        document.querySelectorAll('input[name="price"]').forEach(radio => {
            radio.addEventListener('change', filterProducts);
        });
        
        document.getElementById('applyFilters')?.addEventListener('click', filterProducts);
        
        // Sort event listener
        document.getElementById('sortSelect')?.addEventListener('change', sortProducts);
    }
    
    // Search form handler (works on all pages)
    const searchForm = document.getElementById('searchForm');
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                const query = searchInput.value.trim();
                searchProducts(query);
            }
        });
    }
    
    // Make functions globally accessible
    window.addToCart = addToCart;
    window.updateQuantity = updateQuantity;
    window.removeFromCart = removeFromCart;
});

// Event delegation for add to cart buttons (works for dynamically rendered buttons)
// This is added after all functions are defined, so it will work immediately
(function() {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAddToCartListener);
    } else {
        initAddToCartListener();
    }
    
    function initAddToCartListener() {
        // Only add listener once
        if (window.addToCartListenerAdded) return;
        
        document.addEventListener('click', function(e) {
            const button = e.target.closest('.add-to-cart-btn');
            if (button) {
                e.preventDefault();
                e.stopPropagation();
                const productId = parseInt(button.getAttribute('data-product-id'));
                console.log('Add to cart button clicked, productId:', productId);
                if (productId && !isNaN(productId)) {
                    // Use window.addToCart to ensure it's available
                    if (typeof window.addToCart === 'function') {
                        window.addToCart(productId, 1);
                    } else if (typeof addToCart === 'function') {
                        addToCart(productId, 1);
                    } else {
                        console.error('addToCart function not available');
                    }
                } else {
                    console.error('Invalid product ID:', productId);
                }
            }
        });
        
        window.addToCartListenerAdded = true;
    }
})();
