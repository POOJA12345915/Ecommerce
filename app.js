// Product Data with Images
const products = [
    {
        id: 1,
        name: "Wireless Bluetooth Headphones",
        category: "Electronics",
        price: 79.99,
        originalPrice: 129.99,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
        badge: "Best Seller"
    },
    {
        id: 2,
        name: "Smart Watch Series 5",
        category: "Electronics",
        price: 199.99,
        originalPrice: 299.99,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
        badge: "Sale"
    },
    {
        id: 3,
        name: "Running Shoes Pro",
        category: "Sportswear",
        price: 89.99,
        originalPrice: 149.99,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        badge: "New"
    },
    {
        id: 4,
        name: "Leather Backpack",
        category: "Accessories",
        price: 129.99,
        originalPrice: 179.99,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        badge: "Hot"
    },
    {
        id: 5,
        name: "Vintage Sunglasses",
        category: "Accessories",
        price: 49.99,
        originalPrice: 89.99,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
        badge: "Limited"
    },
    {
        id: 6,
        name: "Gaming Mouse RGB",
        category: "Electronics",
        price: 59.99,
        originalPrice: 99.99,
        image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
        badge: "Sale"
    },
    {
        id: 7,
        name: "Cotton T-Shirt Pack",
        category: "Clothing",
        price: 39.99,
        originalPrice: 59.99,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        badge: "New"
    },
    {
        id: 8,
        name: "Organic Coffee Beans",
        category: "Food & Beverages",
        price: 24.99,
        originalPrice: 34.99,
        image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400",
        badge: "Organic"
    }
];

// Cart Array
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const totalPrice = document.getElementById('totalPrice');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
    setupEventListeners();
});

// Render Products to Grid
function renderProducts() {
    productGrid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${product.badge}</span>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-price">
                    <span class="original-price">$${product.originalPrice.toFixed(2)}</span>
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// Setup Event Listeners
function setupEventListeners() {
    // Open Cart
    cartBtn.addEventListener('click', openCart);
    
    // Close Cart
    closeCart.addEventListener('click', closeCartFunc);
    
    // Close Cart on Overlay Click
    cartOverlay.addEventListener('click', closeCartFunc);
    
    // Clear Cart
    clearCartBtn.addEventListener('click', clearCart);
    
    // Checkout
    checkoutBtn.addEventListener('click', checkout);
    
    // Close cart on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeCartFunc();
        }
    });
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    openCart();
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update Cart Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

// Update Cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart-message">Your cart is empty!</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">
                            <i class="fas fa-minus"></i>
                        </button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                </div>
                <button class="remove-item-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    // Update total price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// Open Cart
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close Cart Function
function closeCartFunc() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Clear Cart
function clearCart() {
    if (cart.length > 0) {
        cart = [];
        updateCartUI();
        showNotification('Cart cleared!');
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    alert(`Thank you for your purchase! Total: $${total.toFixed(2)}\n\nYour order has been placed successfully!`);
    cart = [];
    updateCartUI();
    closeCartFunc();
}

// Show Notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease, fadeOut 0.3s ease 2.7s;
        font-weight: 500;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Add animation styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Make functions globally available
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
