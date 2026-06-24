// ===== Яндекс Метрика =====
(function(m,e,t,r,i,k,a){
    m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
    m[i].l=1*new Date();
    for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
    k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
})(window, document,'script','https://mc.yandex.ru/metrika/tag.js?id=106995534', 'ym');

ym(106995534, 'init', {
    ssr: true, 
    webvisor: true, 
    clickmap: true, 
    ecommerce: "dataLayer", 
    referrer: document.referrer, 
    url: location.href, 
    accurateTrackBounce: true, 
    trackLinks: true
});

// ===== ТОВАРЫ =====
const products = [
    { id: 1, name: "Болт М10х50 оц.", category: "Крепёж", price: 25, unit: "шт", image: "🔩", inStock: true },
    { id: 2, name: "Саморез 4.2х25 мм", category: "Крепёж", price: 0.5, unit: "шт", image: "🔩", inStock: true },
    { id: 3, name: "Анкер клиновый М12х100", category: "Крепёж", price: 85, unit: "шт", image: "📌", inStock: true },
    { id: 4, name: "Дюбель 6х40 мм (10 шт)", category: "Крепёж", price: 45, unit: "уп", image: "📦", inStock: true },
    { id: 5, name: "Перфоратор Bosch GBH 2-28", category: "Инструмент", price: 12500, unit: "шт", image: "🔨", inStock: true },
    { id: 6, name: "Шуруповёрт Makita DF333D", category: "Инструмент", price: 8900, unit: "шт", image: "🪛", inStock: true },
    { id: 7, name: "УШМ (болгарка) 125 мм", category: "Инструмент", price: 4500, unit: "шт", image: "⚙️", inStock: true },
    { id: 8, name: "Набор бит 25 шт", category: "Расходники", price: 350, unit: "набор", image: "🔧", inStock: true },
    { id: 9, name: "Бур SDS-plus 6х110 мм", category: "Расходники", price: 120, unit: "шт", image: "⛏️", inStock: true },
    { id: 10, name: "Круг отрезной 125 мм (5 шт)", category: "Расходники", price: 280, unit: "уп", image: "💿", inStock: true },
    { id: 11, name: "Уровень 1000 мм", category: "Инструмент", price: 850, unit: "шт", image: "📏", inStock: true },
    { id: 12, name: "Гайка М12 оц.", category: "Крепёж", price: 12, unit: "шт", image: "🔩", inStock: true }
];

// ===== КОРЗИНА =====
let cart = [];

function loadCart() {
    const saved = localStorage.getItem('stroykrep_cart');
    if (saved) {
        try {
            cart = JSON.parse(saved);
        } catch(e) { cart = []; }
    }
    updateCartUI();
}

function saveCart() {
    localStorage.setItem('stroykrep_cart', JSON.stringify(cart));
    updateCartUI();
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product || !product.inStock) return false;
    
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: quantity,
            unit: product.unit
        });
    }
    saveCart();
    showNotification(`✅ ${product.name} добавлен в корзину`);
    return true;
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
}

function updateQuantity(productId, delta) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        const newQuantity = item.quantity + delta;
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            saveCart();
        }
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

function getCartItemCount() {
    return cart.reduce((count, item) => count + item.quantity, 0);
}

function clearCart() {
    cart = [];
    saveCart();
}

function updateCartUI() {
    const count = getCartItemCount();
    const countElement = document.getElementById('cart-count');
    if (countElement) countElement.textContent = count;
    
    const container = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');
    
    if (!container) return;
    
    const total = getCartTotal();
    if (totalElement) totalElement.textContent = total.toLocaleString() + ' ₽';
    
    if (cart.length === 0) {
        container.innerHTML = `<div class="text-center text-zinc-500 py-8">Корзина пуста<br>Добавьте товары из каталога</div>`;
        return;
    }
    
    container.innerHTML = cart.map(item => {
        const product = products.find(p => p.id === item.id);
        return `
            <div class="flex gap-3 pb-3 border-b border-zinc-100">
                <div class="w-12 h-12 bg-zinc-100 rounded flex items-center justify-center text-2xl">${product?.image || '📦'}</div>
                <div class="flex-1">
                    <p class="font-bold text-sm">${item.name}</p>
                    <p class="text-red-600 font-bold text-sm">${(item.price * item.quantity).toLocaleString()} ₽</p>
                    <div class="flex items-center gap-2 mt-1">
                        <button class="quantity-btn dec-qty" data-id="${item.id}">-</button>
                        <span class="text-sm font-bold w-8 text-center">${item.quantity}</span>
                        <button class="quantity-btn inc-qty" data-id="${item.id}">+</button>
                        <span class="text-xs text-zinc-500">${item.unit}</span>
                        <button class="remove-item ml-auto text-zinc-400 hover:text-red-600" data-id="${item.id}">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    document.querySelectorAll('.dec-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            updateQuantity(parseInt(btn.dataset.id), -1);
        });
    });
    document.querySelectorAll('.inc-qty').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            updateQuantity(parseInt(btn.dataset.id), 1);
        });
    });
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            removeFromCart(parseInt(btn.dataset.id));
        });
    });
}

// ===== ОТОБРАЖЕНИЕ ТОВАРОВ =====
function renderProducts() {
    const container = document.getElementById('products-container');
    if (!container) return;
    
    container.innerHTML = products.map(product => `
        <div class="product-card bg-white border-2 border-zinc-200 hover:border-red-600 p-5 transition-all">
            <div class="text-4xl mb-3">${product.image}</div>
            <h4 class="font-black text-zinc-900 text-lg uppercase">${product.name}</h4>
            <p class="text-xs text-zinc-500 uppercase tracking-wide mb-2">${product.category}</p>
            <div class="flex justify-between items-center mt-3">
                <div>
                    <span class="text-2xl font-black text-red-600">${product.price.toLocaleString()} ₽</span>
                    <span class="text-xs text-zinc-500">/${product.unit}</span>
                </div>
                <button class="add-to-cart-btn bg-zinc-900 text-white px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-red-600 transition-colors" data-id="${product.id}">
                    В корзину
                </button>
            </div>
            ${!product.inStock ? '<p class="text-red-500 text-xs mt-2">Нет в наличии</p>' : ''}
        </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id, 1);
        });
    });
}

// ===== УВЕДОМЛЕНИЯ =====
let notificationTimeout;
function showNotification(message) {
    let notif = document.getElementById('temp-notification');
    if (!notif) {
        notif = document.createElement('div');
        notif.id = 'temp-notification';
        notif.className = 'fixed top-20 left-1/2 -translate-x-1/2 bg-zinc-900 text-white px-6 py-3 rounded-lg shadow-xl z-[400] font-bold transform transition-all duration-300 opacity-0';
        document.body.appendChild(notif);
    }
    notif.textContent = message;
    notif.style.opacity = '1';
    if (notificationTimeout) clearTimeout(notificationTimeout);
    notificationTimeout = setTimeout(() => {
        notif.style.opacity = '0';
    }, 2000);
}

// ===== БРОНИРОВАНИЕ =====
function generateBookingCode() {
    return 'SK-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

function checkout() {
    if (cart.length === 0) {
        showNotification('❗ Корзина пуста, добавьте товары');
        return;
    }
    
    const name = prompt('Введите ваше имя:');
    if (!name) return;
    
    const phone = prompt('Введите ваш телефон:');
    if (!phone) return;
    
    const total = getCartTotal();
    const bookingCode = generateBookingCode();
    
    const booking = {
        code: bookingCode,
        name: name,
        phone: phone,
        items: [...cart],
        total: total,
        date: new Date().toISOString(),
        status: 'active'
    };
    
    let bookings = JSON.parse(localStorage.getItem('stroykrep_bookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('stroykrep_bookings', JSON.stringify(bookings));
    
    const modal = document.getElementById('checkout-modal');
    const codeElement = document.getElementById('booking-code');
    if (codeElement) codeElement.textContent = bookingCode;
    if (modal) modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    clearCart();
    closeCartSidebar();
    
    console.log('Бронь сохранена:', booking);
}

// ===== УПРАВЛЕНИЕ КОРЗИНОЙ (SIDEBAR) =====
function openCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.add('open');
    if (overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCartSidebar() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar) sidebar.classList.remove('open');
    if (overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
}

// ===== ТЕКУЩИЙ ГОД =====
function setCurrentYear() {
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}

// ===== ОСНОВНАЯ ИНИЦИАЛИЗАЦИЯ =====
document.addEventListener('DOMContentLoaded', () => {
    // Инициализация магазина
    renderProducts();
    loadCart();
    setCurrentYear();
    
    // Mobile Menu Logic
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));
        menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => menu.classList.add('hidden')));
    }
    
    // Modal logic wrapper
    function setupModal(openBtnId, closeBtnId, modalId) {
        const modal = document.getElementById(modalId);
        const openBtn = document.getElementById(openBtnId);
        const closeBtn = document.getElementById(closeBtnId);
        const backdrop = modal ? modal.querySelector('div[aria-hidden="true"]') : null;
        
        const toggle = (show) => {
            if (show) { 
                if (modal) modal.classList.remove('hidden'); 
                document.body.style.overflow = 'hidden'; 
            } else { 
                if (modal) modal.classList.add('hidden'); 
                document.body.style.overflow = ''; 
            }
        };
        
        if (openBtn) openBtn.addEventListener('click', (e) => { e.preventDefault(); toggle(true); });
        if (closeBtn) closeBtn.addEventListener('click', () => toggle(false));
        if (backdrop) backdrop?.addEventListener('click', () => toggle(false));
        document.addEventListener('keydown', (e) => { 
            if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) toggle(false); 
        });
    }
    
    setupModal('privacy-policy-btn', 'close-modal-btn', 'privacy-modal');
    setupModal('rental-open-btn', 'close-rental-modal-btn', 'rental-modal');
    
    // Map Store Switcher Logic
    const mapFrame = document.getElementById('map-frame');
    const storeButtons = document.querySelectorAll('.store-selector');
    
    if (mapFrame && storeButtons.length > 0) {
        storeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const newSrc = btn.getAttribute('data-map-src');
                
                storeButtons.forEach(b => {
                    b.classList.remove('border-zinc-900', 'bg-zinc-900', 'text-white');
                    b.classList.add('border-zinc-300', 'text-zinc-600');
                });
                
                btn.classList.remove('border-zinc-300', 'text-zinc-600');
                btn.classList.add('border-zinc-900', 'bg-zinc-900', 'text-white');
                
                if (mapFrame.src !== newSrc) {
                    mapFrame.src = newSrc;
                }
                
                const hours = btn.getAttribute('data-hours');
                const phone = btn.getAttribute('data-phone');
                const email = btn.getAttribute('data-email');
                
                const hoursElement = document.getElementById('dynamic-hours');
                const phoneElement = document.getElementById('dynamic-phone');
                const emailElement = document.getElementById('dynamic-email');
                
                if (hours && hoursElement) hoursElement.textContent = hours;
                if (phone && phoneElement) {
                    phoneElement.textContent = phone;
                    phoneElement.href = 'tel:' + phone.replace(/[^\d+]/g, '');
                }
                if (email && emailElement) {
                    emailElement.textContent = email;
                    emailElement.href = 'mailto:' + email;
                }
            });
        });
    }
    
    // Кнопки корзины
    const toggleBtn = document.getElementById('cart-toggle-btn');
    const closeBtn = document.getElementById('cart-close-btn');
    const overlay = document.getElementById('cart-overlay');
    const checkoutBtn = document.getElementById('checkout-btn');
    const closeCheckoutModal = document.getElementById('close-checkout-modal');
    const checkoutModal = document.getElementById('checkout-modal');
    
    if (toggleBtn) toggleBtn.addEventListener('click', openCartSidebar);
    if (closeBtn) closeBtn.addEventListener('click', closeCartSidebar);
    if (overlay) overlay.addEventListener('click', closeCartSidebar);
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => {
        checkout();
        closeCartSidebar();
    });
    if (closeCheckoutModal && checkoutModal) {
        closeCheckoutModal.addEventListener('click', () => {
            checkoutModal.classList.add('hidden');
            document.body.style.overflow = '';
        });
    }
    
    if (checkoutModal) {
        const backdrop = checkoutModal.querySelector('.fixed.inset-0.bg-zinc-900\\/90');
        if (backdrop) {
            backdrop.addEventListener('click', () => {
                checkoutModal.classList.add('hidden');
                document.body.style.overflow = '';
            });
        }
    }
});