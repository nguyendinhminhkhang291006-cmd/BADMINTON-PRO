// ==================== TYPES & INTERFACES ====================
interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    originalPrice?: number;
    category: string;
    rating: number;
    reviews: number;
    specs: { [key: string]: string };
    image: string;
}

interface CartItem {
    product: Product;
    quantity: number;
}

interface AppState {
    cart: CartItem[];
    currentPage: string;
    currentProduct?: Product;
}

// ==================== PRODUCT DATA ====================
const PRODUCTS: Product[] = [
    {
        id: 1,
        name: 'Badminton Racket Pro X1',
        description: 'Premium racket with new carbon fiber technology',
        price: 2890000,
        originalPrice: 3290000,
        category: 'vot',
        rating: 5,
        reviews: 128,
        specs: {
            'Material': 'Carbon fiber (100% composite)',
            'Weight': '85g',
            'Length': '675mm',
            'String Tension': '24-26lbs',
            'Warranty': '1 year'
        },
        image: 'https://via.placeholder.com/250x220?text=Vợt+Pro+X1'
    },
    {
        id: 2,
        name: 'Badminton Shoes Elite',
        description: 'Premium shoes imported from Japan',
        price: 1590000,
        originalPrice: 1890000,
        category: 'giay',
        rating: 4.5,
        reviews: 95,
        specs: {
            'Material': 'Mesh + Synthetic leather',
            'Technology': 'Shock absorption cushioning',
            'Size': '36-46',
            'Origin': 'Japan',
            'Warranty': '1 year'
        },
        image: 'https://via.placeholder.com/250x220?text=Giày+Badminton'
    },
    {
        id: 3,
        name: 'Professional Badminton Net',
        description: 'FIFA standard net with sturdy aluminum frame',
        price: 890000,
        originalPrice: 1090000,
        category: 'luoi',
        rating: 5,
        reviews: 156,
        specs: {
            'Material': 'Nylon 100%',
            'Dimensions': '17 x 2.55 m',
            'Frame': 'Premium aluminum',
            'Weight': '2.5kg',
            'Portability': 'High'
        },
        image: 'https://via.placeholder.com/250x220?text=Lưới+Cầu+Lông'
    },
    {
        id: 4,
        name: 'Premium Badminton Shirt',
        description: 'Elastic material, fully breathable',
        price: 490000,
        category: 'ao',
        rating: 5,
        reviews: 203,
        specs: {
            'Material': 'Polyester 100%',
            'Stretch': 'Width and length',
            'Breathability': 'Mesh technology',
            'Size': 'XS - 3XL',
            'Durability': 'High'
        },
        image: 'https://via.placeholder.com/250x220?text=Áo+Cầu+Lông'
    },
    {
        id: 5,
        name: 'Professional Badminton Socks',
        description: 'Unisex high-socks with anti-slip',
        price: 190000,
        category: 'ao',
        rating: 4.5,
        reviews: 87,
        specs: {
            'Material': 'Cotton + Elastane',
            'Height': 'High-ankle',
            'Technology': 'Anti-slip',
            'Quantity': '1 pair',
            'Function': 'Breathable'
        },
        image: 'https://via.placeholder.com/250x220?text=Tất+Cầu+Lông'
    },
    {
        id: 6,
        name: 'Badminton Shorts Unisex',
        description: 'Breathable shorts, professional grade',
        price: 390000,
        category: 'ao',
        rating: 4.5,
        reviews: 112,
        specs: {
            'Material': 'Polyester elastane',
            'Length': 'Shorts',
            'Pockets': 'Deep pockets',
            'Colors': 'Various',
            'Elasticity': 'High'
        },
        image: 'https://via.placeholder.com/250x220?text=Quần+Badminton'
    },
    {
        id: 7,
        name: 'Badminton Feather Shuttlecock Elite',
        description: 'Premium feather shuttlecock, stable flight',
        price: 290000,
        category: 'vot',
        rating: 5,
        reviews: 178,
        specs: {
            'Material': 'Natural feather',
            'Quantity': '12 pcs/tube',
            'Weight': '4.74-5.50g',
            'Standard': 'International',
            'Durability': 'Very high'
        },
        image: 'https://via.placeholder.com/250x220?text=Bóng+Badminton'
    },
    {
        id: 8,
        name: 'Premium Badminton Racket Bag',
        description: 'Racket bag with thick protective layer',
        price: 590000,
        category: 'vot',
        rating: 4.5,
        reviews: 64,
        specs: {
            'Material': 'Nylon + Foam padding',
            'Capacity': 'Large (2 rackets)',
            'Technology': 'Shock absorption',
            'Style': 'With handle',
            'Quality': 'Premium'
        },
        image: 'https://via.placeholder.com/250x220?text=Túi+Vợt'
    }
];

// ==================== APP STATE ====================
const appState: AppState = {
    cart: [],
    currentPage: 'home'
};

// ==================== UTILITY FUNCTIONS ====================
function formatPrice(price: number): string {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
        maximumFractionDigits: 0
    }).format(price);
}

function showToast(message: string, type: 'success' | 'error' = 'success', duration: number = 3000): void {
    const toast = document.getElementById('toast') as HTMLElement;
    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

function updateCartBadge(): void {
    const badge = document.getElementById('cartBadge') as HTMLElement;
    const totalItems = appState.cart.reduce((sum, item) => sum + item.quantity, 0);
    badge.textContent = totalItems.toString();
}

function navigateTo(page: string): void {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(p => p.classList.remove('active'));

    // Show selected page
    const selectedPage = document.getElementById(`${page}-page`) as HTMLElement;
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    // Update active nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => link.classList.remove('active'));
    const activeLink = document.querySelector(`[data-page="${page}"]`) as HTMLElement;
    if (activeLink) {
        activeLink.classList.add('active');
    }

    appState.currentPage = page;

    // Close mobile menu
    closeMobileMenu();

    // Scroll to top
    window.scrollTo(0, 0);

    // Render page content
    if (page === 'products') {
        renderProductsPage();
    } else if (page === 'cart') {
        renderCartPage();
    }
}

function openMobileMenu(): void {
    const navMenu = document.querySelector('.nav-menu') as HTMLElement;
    const overlay = document.getElementById('mobileMenuOverlay') as HTMLElement;
    navMenu.classList.add('active');
    overlay.style.display = 'block';
}

function closeMobileMenu(): void {
    const navMenu = document.querySelector('.nav-menu') as HTMLElement;
    const overlay = document.getElementById('mobileMenuOverlay') as HTMLElement;
    navMenu.classList.remove('active');
    overlay.style.display = 'none';
}

// ==================== PRODUCT FUNCTIONS ====================
function renderProductsPage(): void {
    const grid = document.getElementById('productsGrid') as HTMLElement;
    grid.innerHTML = '';

    const categoryFilter = (document.getElementById('categoryFilter') as HTMLSelectElement).value;
    const sortFilter = (document.getElementById('sortFilter') as HTMLSelectElement).value;

    let filteredProducts = categoryFilter 
        ? PRODUCTS.filter(p => p.category === categoryFilter)
        : [...PRODUCTS];

    // Sort products
    if (sortFilter === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortFilter === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortFilter === 'newest') {
        filteredProducts = filteredProducts.slice(-8);
    }

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <div style="font-size: 3rem; padding: 2rem;">${product.image}</div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span class="rating-text">(${product.reviews})</span>
                </div>
                <div class="product-footer">
                    <span class="price">${formatPrice(product.price)}</span>
                    <button class="btn btn-icon" data-action="quick-view" data-id="${product.id}">→</button>
                </div>
            </div>
        `;

        card.addEventListener('click', (e) => {
            if ((e.target as HTMLElement).getAttribute('data-action') !== 'quick-view') {
                showProductDetail(product.id);
            }
        });

        const quickViewBtn = card.querySelector('[data-action="quick-view"]') as HTMLElement;
        quickViewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            showProductDetail(product.id);
        });

        grid.appendChild(card);
    });
}

function showProductDetail(productId: number): void {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    appState.currentProduct = product;
    renderProductDetailPage(product);
    navigateTo('product-detail');
}

function renderProductDetailPage(product: Product): void {
    const mainImage = document.getElementById('mainImage') as HTMLElement;
    mainImage.textContent = product.image;
    mainImage.style.fontSize = '5rem';

    const thumbnailGallery = document.getElementById('thumbnailGallery') as HTMLElement;
    thumbnailGallery.innerHTML = '';
    for (let i = 0; i < 4; i++) {
        const thumb = document.createElement('div');
        thumb.style.fontSize = '2rem';
        thumb.style.padding = '1rem';
        thumb.textContent = product.image;
        thumbnailGallery.appendChild(thumb);
    }

    (document.getElementById('detailProductName') as HTMLElement).textContent = product.name;
    (document.getElementById('detailStars') as HTMLElement).textContent = 
        '★'.repeat(Math.floor(product.rating)) + '☆'.repeat(5 - Math.floor(product.rating));
    (document.getElementById('detailRatingText') as HTMLElement).textContent = 
        `${product.rating} trên 5 (${product.reviews} đánh giá)`;
    (document.getElementById('detailPrice') as HTMLElement).textContent = formatPrice(product.price);
    
    if (product.originalPrice) {
        (document.getElementById('detailOriginalPrice') as HTMLElement).textContent = 
            formatPrice(product.originalPrice);
    }

    (document.getElementById('detailDescription') as HTMLElement).innerHTML = 
        `<p>${product.description}</p>`;

    const specsHTML = Object.entries(product.specs)
        .map(([key, value]) => `<p><strong>${key}:</strong> ${value}</p>`)
        .join('');
    (document.getElementById('detailSpecs') as HTMLElement).innerHTML = specsHTML;

    (document.getElementById('quantityInput') as HTMLInputElement).value = '1';

    const addBtn = document.getElementById('addToCartBtn') as HTMLElement;
    addBtn.onclick = () => addToCart(product.id);
}

function addToCart(productId: number): void {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const quantity = parseInt((document.getElementById('quantityInput') as HTMLInputElement).value);
    const existingItem = appState.cart.find(item => item.product.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        appState.cart.push({ product, quantity });
    }

    updateCartBadge();
    showToast(`Đã thêm "${product.name}" vào giỏ hàng!`, 'success');
}

// ==================== CART FUNCTIONS ====================
function renderCartPage(): void {
    const cartItemsContainer = document.getElementById('cartItems') as HTMLElement;
    const emptyCart = document.getElementById('emptyCart') as HTMLElement;

    if (appState.cart.length === 0) {
        cartItemsContainer.style.display = 'none';
        emptyCart.style.display = 'block';
        (document.querySelector('.cart-sidebar') as HTMLElement).style.display = 'none';
        return;
    }

    cartItemsContainer.style.display = 'block';
    emptyCart.style.display = 'none';
    (document.querySelector('.cart-sidebar') as HTMLElement).style.display = 'block';

    cartItemsContainer.innerHTML = '';

    appState.cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'cart-item';
        itemElement.innerHTML = `
            <div class="cart-item-image">
                <div style="font-size: 2rem;">${item.product.image}</div>
            </div>
            <div class="cart-item-info">
                <h3>${item.product.name}</h3>
                <p class="cart-item-price">${formatPrice(item.product.price)}</p>
                <div class="cart-item-controls">
                    <div class="cart-quantity">
                        <button data-action="decrease" data-id="${item.product.id}">−</button>
                        <input type="number" value="${item.quantity}" data-id="${item.product.id}" readonly>
                        <button data-action="increase" data-id="${item.product.id}">+</button>
                    </div>
                    <button class="cart-remove" data-id="${item.product.id}">×</button>
                </div>
            </div>
        `;

        const decreaseBtn = itemElement.querySelector('[data-action="decrease"]') as HTMLElement;
        const increaseBtn = itemElement.querySelector('[data-action="increase"]') as HTMLElement;
        const removeBtn = itemElement.querySelector('.cart-remove') as HTMLElement;

        decreaseBtn.addEventListener('click', () => updateCartQuantity(item.product.id, -1));
        increaseBtn.addEventListener('click', () => updateCartQuantity(item.product.id, 1));
        removeBtn.addEventListener('click', () => removeFromCart(item.product.id));

        cartItemsContainer.appendChild(itemElement);
    });

    updateCartSummary();
}

function updateCartQuantity(productId: number, change: number): void {
    const item = appState.cart.find(i => i.product.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        renderCartPage();
    }
}

function removeFromCart(productId: number): void {
    const product = PRODUCTS.find(p => p.id === productId);
    appState.cart = appState.cart.filter(item => item.product.id !== productId);
    updateCartBadge();
    renderCartPage();
    if (product) {
        showToast(`Đã xóa "${product.name}" khỏi giỏ hàng`, 'success');
    }
}

function updateCartSummary(): void {
    const subtotal = appState.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    const shipping = 0;
    const discount = 0;
    const total = subtotal + shipping - discount;

    (document.getElementById('subtotal') as HTMLElement).textContent = formatPrice(subtotal);
    (document.getElementById('discount') as HTMLElement).textContent = formatPrice(discount);
    (document.getElementById('total') as HTMLElement).textContent = formatPrice(total);
}

// ==================== LOGIN FUNCTIONS ====================
function handleLogin(e: Event): void {
    e.preventDefault();
    const email = (document.getElementById('email') as HTMLInputElement).value;
    const password = (document.getElementById('password') as HTMLInputElement).value;

    if (email && password) {
        showToast(`Xin chào ${email.split('@')[0]}! Đăng nhập thành công`, 'success');
        setTimeout(() => navigateTo('home'), 1500);
    } else {
        showToast('Vui lòng nhập email và mật khẩu', 'error');
    }
}

// ==================== EVENT LISTENERS ====================
document.addEventListener('DOMContentLoaded', () => {
    // Navigation
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = (e.target as HTMLElement).getAttribute('data-page');
            if (page) navigateTo(page);
        });
    });

    // Mobile menu
    const menuToggle = document.getElementById('menuToggle') as HTMLElement;
    const mobileOverlay = document.getElementById('mobileMenuOverlay') as HTMLElement;

    menuToggle.addEventListener('click', openMobileMenu);
    mobileOverlay.addEventListener('click', closeMobileMenu);

    // Featured products on home page
    const heroBtn = document.getElementById('heroBtn') as HTMLElement;
    if (heroBtn) {
        heroBtn.addEventListener('click', () => navigateTo('products'));
    }

    const quickViewButtons = document.querySelectorAll('[data-action="quick-view"]');
    quickViewButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt((e.target as HTMLElement).getAttribute('data-id') || '0');
            if (productId) showProductDetail(productId);
        });
    });

    // Product detail page
    const quantityMinus = document.getElementById('quantityMinus') as HTMLElement;
    const quantityPlus = document.getElementById('quantityPlus') as HTMLElement;
    const quantityInput = document.getElementById('quantityInput') as HTMLInputElement;

    if (quantityMinus) {
        quantityMinus.addEventListener('click', () => {
            const value = parseInt(quantityInput.value);
            if (value > 1) quantityInput.value = (value - 1).toString();
        });
    }

    if (quantityPlus) {
        quantityPlus.addEventListener('click', () => {
            const value = parseInt(quantityInput.value);
            quantityInput.value = (value + 1).toString();
        });
    }

    // Filters
    const categoryFilter = document.getElementById('categoryFilter') as HTMLSelectElement;
    const sortFilter = document.getElementById('sortFilter') as HTMLSelectElement;

    if (categoryFilter) {
        categoryFilter.addEventListener('change', renderProductsPage);
    }

    if (sortFilter) {
        sortFilter.addEventListener('change', renderProductsPage);
    }

    // Cart checkout
    const checkoutBtn = document.getElementById('checkoutBtn') as HTMLElement;
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (appState.cart.length > 0) {
                const total = appState.cart.reduce((sum, item) => 
                    sum + (item.product.price * item.quantity), 0);
                showToast(`Đặt hàng thành công! Tổng tiền: ${formatPrice(total)}`, 'success');
                appState.cart = [];
                updateCartBadge();
                setTimeout(() => navigateTo('home'), 2000);
            }
        });
    }

    // Login
    const loginForm = document.getElementById('loginForm') as HTMLFormElement;
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    // Hash routing
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.slice(2) || 'home';
        if (hash === 'product-detail') {
            // Keep showing product detail
        } else {
            navigateTo(hash);
        }
    });

    // Initialize
    navigateTo('home');
});

// Simple scroll animation for featured products
document.addEventListener('DOMContentLoaded', () => {
    const observerOptions: IntersectionObserverInit = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                (entry.target as HTMLElement).style.opacity = '1';
                (entry.target as HTMLElement).style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const cards = document.querySelectorAll('.product-card, .benefit-card');
    cards.forEach(card => {
        (card as HTMLElement).style.opacity = '0';
        (card as HTMLElement).style.transform = 'translateY(20px)';
        (card as HTMLElement).style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(card);
    });
});
