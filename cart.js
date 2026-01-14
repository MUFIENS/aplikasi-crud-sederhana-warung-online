// Shopping Cart Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Load cart from localStorage
    cart = JSON.parse(localStorage.getItem('cart')) || [];
    console.log('Cart loaded on cart page:', cart);
    
    // Update cart badge immediately when page loads
    updateCartBadge();
    
    renderCart();
    loadRecommendedProducts();
    
    // Clear cart button
    document.getElementById('clearCart')?.addEventListener('click', function() {
        if (confirm('Apakah Anda yakin ingin mengosongkan keranjang belanja?')) {
            cart = [];
            saveCart();
            renderCart();
            showToast('Keranjang belanja dikosongkan!');
        }
    });
    
    // Checkout button
    document.getElementById('checkoutBtn')?.addEventListener('click', function() {
        if (cart.length === 0) {
            showToast('Keranjang belanja masih kosong!');
            return;
        }
        
        const modal = new bootstrap.Modal(document.getElementById('checkoutModal'));
        modal.show();
    });
    
    // Process checkout
    document.getElementById('processCheckout')?.addEventListener('click', function() {
        const form = document.getElementById('checkoutForm');
        
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        
        // Simulate order processing
        const processBtn = this;
        processBtn.disabled = true;
        processBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Memproses...';
        
        setTimeout(() => {
            // Clear cart
            cart = [];
            saveCart();
            
            // Close checkout modal
            bootstrap.Modal.getInstance(document.getElementById('checkoutModal')).hide();
            
            // Show success modal
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();
            
            // Reset button
            processBtn.disabled = false;
            processBtn.innerHTML = '<i class="bi bi-check-circle me-2"></i>Proses Pesanan';
            
            // Reset form
            form.reset();
            
            // Update cart display
            renderCart();
        }, 2000);
    });
    
    // Apply promo code
    document.getElementById('applyPromo')?.addEventListener('click', function() {
        const promoCode = document.getElementById('promoCode').value.trim();
        
        if (!promoCode) {
            showToast('Masukkan kode promo terlebih dahulu!');
            return;
        }
        
        // Simulate promo code validation
        if (promoCode.toUpperCase() === 'WARUNG10') {
            showToast('Kode promo berhasil! Diskon 10% diterapkan.');
            updateOrderSummary(10); // 10% discount
        } else if (promoCode.toUpperCase() === 'WARUNG20') {
            showToast('Kode promo berhasil! Diskon 20% diterapkan.');
            updateOrderSummary(20); // 20% discount
        } else {
            showToast('Kode promo tidak valid!');
        }
    });
});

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

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartBadge();
}

// Update cart badge
function updateCartBadge() {
    const badges = document.querySelectorAll('.badge.rounded-pill.bg-danger');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    console.log('Updating cart badge with total items:', totalItems);
    
    badges.forEach(badge => {
        badge.textContent = totalItems;
    });
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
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
    renderCart();
    showToast('Produk berhasil ditambahkan ke keranjang!');
    
    console.log('Cart after adding:', cart);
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

// Remove from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
}

// Render cart items
function renderCart() {
    console.log('Rendering cart, current cart data:', cart);
    
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartContainer = document.getElementById('emptyCart');
    const cartItemCount = document.getElementById('cartItemCount');
    
    console.log('Cart items container:', cartItemsContainer);
    console.log('Empty cart container:', emptyCartContainer);
    
    if (cart.length === 0) {
        console.log('Cart is empty, showing empty message');
        // Show empty cart message
        if (cartItemsContainer) cartItemsContainer.classList.add('d-none');
        if (emptyCartContainer) emptyCartContainer.classList.remove('d-none');
        if (cartItemCount) cartItemCount.textContent = '0';
        
        updateOrderSummary(0);
        return;
    }
    
    console.log('Cart has items, hiding empty message');
    // Hide empty cart message
    if (cartItemsContainer) cartItemsContainer.classList.remove('d-none');
    if (emptyCartContainer) emptyCartContainer.classList.add('d-none');
    if (cartItemCount) cartItemCount.textContent = cart.length;
    
    // Render cart items
    const cartItemsHtml = cart.map(item => `
        <div class="cart-item">
            <div class="row align-items-center">
                <div class="col-auto">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                </div>
                <div class="col">
                    <h6 class="mb-1">${item.name}</h6>
                    <small class="text-muted">${item.category === 'makanan' ? 'Makanan' : 'Minuman'}</small>
                </div>
                <div class="col-auto">
                    <div class="input-group input-group-sm" style="width: 120px;">
                        <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity(${item.id}, -1)">
                            <i class="bi bi-dash"></i>
                        </button>
                        <input type="number" class="form-control text-center quantity-input" value="${item.quantity}" min="1" max="99" readonly>
                        <button class="btn btn-outline-secondary" type="button" onclick="updateQuantity(${item.id}, 1)">
                            <i class="bi bi-plus"></i>
                        </button>
                    </div>
                </div>
                <div class="col-auto">
                    <div class="text-end">
                        <div class="fw-bold">${formatCurrency(item.price * item.quantity)}</div>
                        <small class="text-muted">${formatCurrency(item.price)} x ${item.quantity}</small>
                    </div>
                </div>
                <div class="col-auto">
                    <button class="btn btn-sm btn-outline-danger" onclick="removeFromCart(${item.id})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    console.log('Generated cart HTML:', cartItemsHtml);
    
    if (cartItemsContainer) {
        console.log('Setting innerHTML to cartItemsContainer');
        cartItemsContainer.innerHTML = cartItemsHtml;
        console.log('Cart items container after update:', cartItemsContainer.innerHTML);
    } else {
        console.log('Cart items container not found!');
    }
    
    updateOrderSummary(0);
    updateCartBadge(); // Update badge after rendering cart
}

// Update order summary
function updateOrderSummary(discountPercent = 0) {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = subtotal * (discountPercent / 100);
    const shipping = subtotal > 50000 ? 0 : 10000; // Free shipping for orders > 50k
    const total = subtotal - discount + shipping;
    
    // Update display
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');
    
    if (subtotalEl) subtotalEl.textContent = formatCurrency(subtotal);
    if (discountEl) discountEl.textContent = `- ${formatCurrency(discount)}`;
    if (shippingEl) shippingEl.textContent = shipping === 0 ? 'GRATIS' : formatCurrency(shipping);
    if (totalEl) totalEl.textContent = formatCurrency(total);
}

// Test function - add sample item to cart
function testAddItem() {
    console.log('Test: Adding sample item to cart');
    
    // Sample product data
    const sampleProduct = {
        id: 999,
        name: 'Test Product',
        category: 'makanan',
        price: 15000,
        image: 'https://via.placeholder.com/80x80/22C55E/FFFFFF?text=Test',
        description: 'This is a test product',
        quantity: 1
    };
    
    // Add to cart
    const existingItem = cart.find(item => item.id === sampleProduct.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(sampleProduct);
    }
    
    saveCart();
    renderCart();
    showToast('Test item berhasil ditambahkan!');
}

// Load recommended products
function loadRecommendedProducts() {
    const container = document.getElementById('recommendedProducts');
    if (!container) {
        console.log('Recommended products container not found');
        return;
    }
    
    console.log('Loading recommended products...');
    console.log('Current cart:', cart);
    
    // Get random products (excluding those already in cart)
    const cartProductIds = cart.map(item => item.id);
    console.log('Cart product IDs:', cartProductIds);
    
    const availableProducts = products.filter(p => !cartProductIds.includes(p.id));
    console.log('Available products for recommendations:', availableProducts);
    
    const recommended = availableProducts.sort(() => 0.5 - Math.random()).slice(0, 4);
    console.log('Selected recommended products:', recommended);
    
    container.innerHTML = recommended.map(product => `
        <div class="col-6 col-md-3">
            <div class="recommended-product">
                <img src="${product.image}?v=${Date.now()}" alt="${product.name}" class="img-fluid rounded mb-2" style="height: 80px; object-fit: cover;">
                <div class="small">${product.name}</div>
                <div class="fw-bold text-success">${formatCurrency(product.price)}</div>
                <div class="d-flex gap-1">
                    <a href="product-detail.html?id=${product.id}" class="btn btn-sm btn-outline-primary flex-fill">
                        <i class="bi bi-eye"></i>
                    </a>
                    <button class="btn btn-sm btn-success flex-fill" onclick="addToCart(${product.id})">
                        <i class="bi bi-cart-plus"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    console.log('Recommended products HTML set');
}

// Make functions globally accessible
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.testAddItem = testAddItem;
